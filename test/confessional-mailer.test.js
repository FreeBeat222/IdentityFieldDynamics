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

test("requires an explicit SMTP host and defaults to standard submission port 587", () => {
  assert.throws(() => capture(), /SMTP_HOST must be configured/);
  const h = capture({ SMTP_HOST: "smtp.example.com" });
  assert.deepEqual(h.options, {
    host: "smtp.example.com", port: 587, secure: false,
    requireTLS: false, ignoreTLS: false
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
