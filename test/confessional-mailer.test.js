const test = require("node:test");
const assert = require("node:assert/strict");
const { createMailTransport } = require("../lib/confessional-mailer");

function capture(env = {}) {
  let options;
  const transport = { sendMail: async () => ({ messageId: "test-message" }) };
  const result = createMailTransport({
    env,
    nodemailer: { createTransport(value) { options = value; return transport; } }
  });
  return { options, result, transport };
}

test("defaults to GoDaddy cPanel local relay settings", () => {
  const h = capture();
  assert.deepEqual(h.options, {
    host: "localhost", port: 25, secure: false, requireTLS: false, ignoreTLS: true
  });
  assert.equal(h.result, h.transport);
});

test("supports authenticated implicit TLS on port 465", () => {
  const h = capture({
    SMTP_HOST: "mail.example.com",
    SMTP_PORT: "465",
    SMTP_USER: "sender@example.com",
    SMTP_PASSWORD: "secret"
  });
  assert.deepEqual(h.options, {
    host: "mail.example.com", port: 465, secure: true,
    requireTLS: false, ignoreTLS: false,
    auth: { user: "sender@example.com", pass: "secret" }
  });
});

test("supports authenticated STARTTLS on port 587", () => {
  const h = capture({
    SMTP_HOST: "mail.example.com",
    SMTP_PORT: "587",
    SMTP_USER: "sender@example.com",
    SMTP_PASSWORD: "secret",
    SMTP_REQUIRE_TLS: "true"
  });
  assert.equal(h.options.secure, false);
  assert.equal(h.options.requireTLS, true);
  assert.equal(h.options.auth.user, "sender@example.com");
});

test("rejects incomplete credentials, invalid ports, and conflicting TLS modes", () => {
  assert.throws(() => capture({ SMTP_USER: "sender@example.com" }), /configured together/);
  assert.throws(() => capture({ SMTP_PORT: "70000" }), /valid TCP port/);
  assert.throws(() => capture({ SMTP_SECURE: "true", SMTP_REQUIRE_TLS: "true" }), /conflicting settings/);
});

test("accepts the existing SMTP_PASS environment variable", () => {
  const h = capture({
    SMTP_USER: "sender@example.com",
    SMTP_PASS: "secret"
  });
  assert.deepEqual(h.options.auth, {
    user: "sender@example.com", pass: "secret"
  });
});

test("falls back from denied loopback:465 to the documented cPanel localhost:25 relay", async () => {
  const created = [];
  const attempts = [];
  const message = { to: "participant@example.com", subject: "Verify", text: "Link" };
  const denied = Object.assign(new Error("connect EACCES 127.0.0.1:465"), {
    code: "ESOCKET", originalCode: "EACCES", syscall: "connect",
    address: "127.0.0.1", port: 465
  });
  const nodemailer = {
    createTransport(options) {
      created.push(options);
      const index = created.length - 1;
      return {
        async sendMail(value) {
          attempts.push({ index, value });
          if (index === 0) throw denied;
          return { messageId: "cpanel-relay-message" };
        }
      };
    }
  };
  const transport = createMailTransport({
    nodemailer,
    env: { SMTP_HOST: "127.0.0.1", SMTP_PORT: "465" }
  });
  const result = await transport.sendMail(message);
  assert.equal(created.length, 2);
  assert.deepEqual(created[1], {
    host: "localhost", port: 25, secure: false,
    requireTLS: false, ignoreTLS: true
  });
  assert.deepEqual(attempts.map(item => item.index), [0, 1]);
  assert.equal(attempts[1].value, message);
  assert.equal(result.messageId, "cpanel-relay-message");
});

test("does not downgrade authenticated SMTP after a denied loopback:465 connection", async () => {
  let created = 0;
  const denied = Object.assign(new Error("connect EACCES ::1:465"), {
    code: "ESOCKET", originalCode: "EACCES", syscall: "connect",
    address: "::1", port: 465
  });
  const transport = createMailTransport({
    env: {
      SMTP_HOST: "::1", SMTP_PORT: "465",
      SMTP_USER: "sender@example.com", SMTP_PASSWORD: "secret"
    },
    nodemailer: {
      createTransport() {
        created += 1;
        return { sendMail: async () => { throw denied; } };
      }
    }
  });
  await assert.rejects(transport.sendMail({ to: "participant@example.com" }), error => error === denied);
  assert.equal(created, 1);
});

test("does not downgrade non-loopback SMTP after a denied connection", async () => {
  let created = 0;
  const denied = Object.assign(new Error("connect EACCES mail.example.com:465"), {
    code: "ESOCKET", originalCode: "EACCES", syscall: "connect",
    address: "mail.example.com", port: 465
  });
  const transport = createMailTransport({
    env: { SMTP_HOST: "mail.example.com", SMTP_PORT: "465" },
    nodemailer: {
      createTransport() {
        created += 1;
        return { sendMail: async () => { throw denied; } };
      }
    }
  });
  await assert.rejects(transport.sendMail({ to: "participant@example.com" }), error => error === denied);
  assert.equal(created, 1);
});

test("uses the GoDaddy Node.js Hosting email gateway without SMTP credentials", async () => {
  let request;
  const transport = createMailTransport({
    env: { EMAIL_TRANSPORT: "godaddy-gateway" },
    fetchImpl: async (url, options) => {
      request = { url, options };
      return { ok: true, status: 200, json: async () => ({ success: true, messageId: "gateway-123" }) };
    }
  });
  const result = await transport.sendMail({
    to: "participant@example.com",
    subject: "Verify account",
    text: "Verification link",
    html: "<p>Verification link</p>"
  });
  assert.equal(request.url, "http://127.0.0.1:2525/api/email/send");
  assert.deepEqual(JSON.parse(request.options.body), {
    to: ["participant@example.com"],
    subject: "Verify account",
    text: "Verification link",
    html: "<p>Verification link</p>"
  });
  assert.equal(result.messageId, "gateway-123");
});

test("includes sender and reply-to fields when provided to the gateway", async () => {
  let payload;
  const transport = createMailTransport({
    env: { GODADDY_EMAIL_GATEWAY: "true" },
    fetchImpl: async (_url, options) => {
      payload = JSON.parse(options.body);
      return { ok: true, status: 200, json: async () => ({ success: true }) };
    }
  });
  await transport.sendMail({
    from: "noreply@example.com",
    to: ["one@example.com", "two@example.com"],
    replyTo: "reply@example.com",
    subject: "Subject",
    text: "Text"
  });
  assert.deepEqual(payload, {
    to: ["one@example.com", "two@example.com"],
    subject: "Subject",
    text: "Text",
    from: "noreply@example.com",
    replyTo: "reply@example.com"
  });
});

test("rejects unsuccessful GoDaddy gateway responses", async () => {
  const transport = createMailTransport({
    env: { EMAIL_TRANSPORT: "godaddy-gateway" },
    fetchImpl: async () => ({
      ok: false, status: 422, json: async () => ({ success: false, error: "invalid sender" })
    })
  });
  await assert.rejects(
    transport.sendMail({ to: "person@example.com", subject: "Test", text: "Test" }),
    /invalid sender/
  );
});
