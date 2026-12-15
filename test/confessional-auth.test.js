const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createConfessionalAuth, normalizeEmail, hashPassword, verifyPassword, sha256
} = require("../lib/confessional-auth");

function harness() {
  const calls = [];
  const db = {
    async execute(sql, params) {
      calls.push({ sql, params });
      if (/INSERT INTO ifd_participants/.test(sql)) return [{ insertId: 17, affectedRows: 1 }];
      if (/SELECT participant_id FROM ifd_email_tokens/.test(sql)) return [[{ participant_id: 17 }]];
      if (/SELECT participant_id,email FROM ifd_participants/.test(sql)) {
        return params[0] === "person@example.com" ? [[{ participant_id: 17, email: "Person@example.com" }]] : [[]];
      }
      if (/SELECT participant_id,display_name,password_hash,account_status/.test(sql)) {
        return [[{ participant_id: 17, display_name: "Researcher", password_hash: harness.passwordHash, account_status: "active" }]];
      }
      if (/SELECT p\.participant_id,p\.display_name,EXISTS/.test(sql)) {
        return [[{ participant_id: 17, display_name: "Researcher", is_moderator: 1 }]];
      }
      return [{ affectedRows: 1 }];
    },
    async beginTransaction() {},
    async commit() {},
    async rollback() {}
  };
  return {
    calls,
    auth: createConfessionalAuth({ withDb: callback => callback(db) })
  };
}

test("normalizes email addresses and rejects malformed values", () => {
  assert.equal(normalizeEmail("  Person@Example.COM "), "person@example.com");
  assert.throws(() => normalizeEmail("not-an-email"), /valid email/);
});

test("password hashes are salted, non-reversible, and verified with timing-safe comparison", async () => {
  const first = await hashPassword("a sufficiently long password");
  const second = await hashPassword("a sufficiently long password");
  assert.notEqual(first, second);
  assert.equal(await verifyPassword("a sufficiently long password", first), true);
  assert.equal(await verifyPassword("incorrect password", first), false);
  assert.equal(await verifyPassword("anything", "invalid"), false);
});

test("registration stores only a hash of its one-time verification token", async () => {
  const h = harness();
  const result = await h.auth.register({
    email: "Person@example.com",
    password: "a sufficiently long password",
    displayName: "Researcher"
  });
  assert.equal(result.participantId, 17);
  assert.equal(typeof result.verificationToken, "string");
  const tokenInsert = h.calls.find(call => /INSERT INTO ifd_email_tokens/.test(call.sql));
  assert.ok(tokenInsert);
  assert.equal(tokenInsert.params[0], sha256(result.verificationToken));
  assert.notEqual(tokenInsert.params[0], result.verificationToken);
  assert.match(h.calls[0].sql, /pending_verification/);
  assert.ok(h.calls.some(call => /participant\.registered/.test(call.sql)));
});

test("resends verification only for pending accounts and hashes the new token", async () => {
  const h = harness();
  const pending = await h.auth.resendVerification("Person@example.com");
  assert.equal(pending.email, "Person@example.com");
  const tokenInsert = h.calls.find(call => /INSERT INTO ifd_email_tokens/.test(call.sql));
  assert.equal(tokenInsert.params[0], sha256(pending.verificationToken));
  assert.ok(h.calls.some(call => /UPDATE ifd_email_tokens SET consumed_at=NOW/.test(call.sql)));
  assert.equal(await h.auth.resendVerification("missing@example.com"), null);
});

test("email verification consumes the token and activates the participant", async () => {
  const h = harness();
  assert.equal(await h.auth.verifyEmail("v".repeat(48)), true);
  assert.ok(h.calls.some(call => /consumed_at=NOW/.test(call.sql)));
  assert.ok(h.calls.some(call => /account_status='active'/.test(call.sql)));
  assert.ok(h.calls.some(call => /participant\.email_verified/.test(call.sql)));
  assert.equal(await h.auth.verifyEmail("short"), false);
});

test("authentication requires an active account and session tokens are hashed at rest", async () => {
  const h = harness();
  harness.passwordHash = await hashPassword("a sufficiently long password");
  const participant = await h.auth.authenticate({ email: "person@example.com", password: "a sufficiently long password" });
  assert.deepEqual(participant, { participantId: 17, displayName: "Researcher" });
  const session = await h.auth.createSession(17);
  assert.equal(typeof session.token, "string");
  const sessionInsert = h.calls.find(call => /INSERT INTO ifd_auth_sessions/.test(call.sql));
  assert.equal(sessionInsert.params[0], sha256(session.token));
  assert.notEqual(sessionInsert.params[0], session.token);
  assert.deepEqual(await h.auth.getSession(session.token), { participant_id: 17, display_name: "Researcher", is_moderator: 1 });
  await h.auth.revokeSession(session.token);
  assert.ok(h.calls.some(call => /revoked_at=NOW/.test(call.sql)));
});


test("password-reset requests store only a hash of a one-hour reset token", async () => {
  const h = harness();
  const result = await h.auth.requestPasswordReset("Person@example.com");
  assert.equal(result.email, "Person@example.com");
  assert.equal(typeof result.resetToken, "string");
  const tokenInsert = h.calls.find(call => /INSERT INTO ifd_email_tokens/.test(call.sql));
  assert.ok(tokenInsert);
  assert.equal(tokenInsert.params[0], sha256(result.resetToken));
  assert.notEqual(tokenInsert.params[0], result.resetToken);
  assert.match(tokenInsert.sql, /'reset_password'/);
  assert.match(tokenInsert.sql, /INTERVAL 1 HOUR/);
  assert.ok(h.calls.some(call => /purpose='reset_password'/.test(call.sql)));
  assert.equal(await h.auth.requestPasswordReset("missing@example.com"), null);
});

test("password reset consumes the token, changes the password, revokes sessions, and records TRACE", async () => {
  const h = harness();
  const resetToken = "r".repeat(48);
  const changed = await h.auth.resetPassword({
    token: resetToken,
    password: "a different sufficiently long password"
  });
  assert.equal(changed, true);
  const lookup = h.calls.find(call => /SELECT participant_id FROM ifd_email_tokens/.test(call.sql));
  assert.equal(lookup.params[0], sha256(resetToken));
  assert.match(lookup.sql, /purpose='reset_password'/);
  const passwordUpdate = h.calls.find(call => /UPDATE ifd_participants SET password_hash/.test(call.sql));
  assert.ok(passwordUpdate);
  assert.equal(await verifyPassword("a different sufficiently long password", passwordUpdate.params[0]), true);
  assert.ok(h.calls.some(call => /UPDATE ifd_email_tokens SET consumed_at/.test(call.sql) && /reset_password/.test(call.sql)));
  assert.ok(h.calls.some(call => /UPDATE ifd_auth_sessions SET revoked_at/.test(call.sql)));
  assert.ok(h.calls.some(call => /participant\.password_reset/.test(call.sql)));
  assert.equal(await h.auth.resetPassword({ token: "short", password: "a different sufficiently long password" }), false);
});
