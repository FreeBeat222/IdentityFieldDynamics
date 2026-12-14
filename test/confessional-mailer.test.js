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
