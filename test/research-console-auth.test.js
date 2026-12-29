const test = require("node:test");
const assert = require("node:assert/strict");
const { createResearchConsoleAuth, SESSION_TTL_MS, MIN_SECRET_LENGTH } = require("../lib/research-console-auth");

test("administrator authentication requires a sufficiently long configured secret", () => {
  const auth = createResearchConsoleAuth({ secret: "too-short" });
  assert.equal(auth.isConfigured(), false);
  assert.equal(auth.authenticate("too-short"), false);
  assert.throws(() => auth.createSession(), /not configured/);
});

test("valid administrator password creates a signed, time-limited session", () => {
  let now = 1_800_000_000_000;
  const secret = "a-secure-test-password-with-more-than-32-characters";
  assert.ok(secret.length >= MIN_SECRET_LENGTH);
  const auth = createResearchConsoleAuth({ secret, now: () => now });
  assert.equal(auth.isConfigured(), true);
  assert.equal(auth.authenticate(secret), true);
  assert.equal(auth.authenticate(secret + "wrong"), false);
  const session = auth.createSession();
  assert.equal(session.expiresAt, now + SESSION_TTL_MS);
  assert.equal(auth.verifySession(session.token), true);
  assert.equal(auth.verifySession(session.token + "x"), false);
});

test("administrator sessions expire and cannot be forged with a changed expiry", () => {
  let now = 1_800_000_000_000;
  const auth = createResearchConsoleAuth({
    secret: "another-secure-test-password-with-more-than-32-characters",
    now: () => now
  });
  const session = auth.createSession();
  const changedExpiry = String(session.expiresAt + 1000) + "." + session.token.split(".")[1];
  assert.equal(auth.verifySession(changedExpiry), false);
  now += SESSION_TTL_MS + 1;
  assert.equal(auth.verifySession(session.token), false);
  assert.equal(auth.verifySession("malformed"), false);
});
