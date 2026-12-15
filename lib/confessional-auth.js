const crypto = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(crypto.scrypt);
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 14;
const VERIFY_TTL_MS = 1000 * 60 * 60 * 24;

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}
function newToken() {
  return crypto.randomBytes(32).toString("base64url");
}
function normalizeEmail(value) {
  if (typeof value !== "string") throw new TypeError("A valid email address is required.");
  const email = value.trim().toLowerCase();
  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new TypeError("A valid email address is required.");
  }
  return email;
}
function validatePassword(value) {
  if (typeof value !== "string" || value.length < 12 || value.length > 256) {
    throw new TypeError("Password must contain 12 to 256 characters.");
  }
  return value;
}
async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = await scrypt(validatePassword(password), salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return "scrypt$" + salt.toString("hex") + "$" + Buffer.from(derived).toString("hex");
}
async function verifyPassword(password, encoded) {
  if (typeof encoded !== "string") return false;
  const parts = encoded.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt" || !/^[a-f0-9]{32}$/i.test(parts[1]) || !/^[a-f0-9]{128}$/i.test(parts[2])) return false;
  const actual = Buffer.from(await scrypt(String(password), Buffer.from(parts[1], "hex"), 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }));
  const expected = Buffer.from(parts[2], "hex");
  return crypto.timingSafeEqual(actual, expected);
}
function validDisplayName(value) {
  if (typeof value !== "string") throw new TypeError("Display name must contain 1 to 80 characters.");
  const name = value.trim();
  if (!name || name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) throw new TypeError("Display name must contain 1 to 80 characters.");
  return name;
}

function createConfessionalAuth({ withDb, now = () => new Date() }) {
  if (typeof withDb !== "function") throw new TypeError("withDb dependency is required.");
  async function transaction(db, callback) {
    await db.beginTransaction();
    try { const result = await callback(); await db.commit(); return result; }
    catch (error) { await db.rollback(); throw error; }
  }
  return {
    async register({ email, password, displayName }) {
      const normalized = normalizeEmail(email);
      const name = validDisplayName(displayName);
      const passwordHash = await hashPassword(password);
      const verificationToken = newToken();
      const tokenHash = sha256(verificationToken);
      return withDb(db => transaction(db, async () => {
        const [result] = await db.execute(
          "INSERT INTO ifd_participants (email,email_normalized,password_hash,display_name,account_status,created_at,updated_at) VALUES (?,?,?,?, 'pending_verification',NOW(3),NOW(3))",
          [email.trim(), normalized, passwordHash, name]
        );
        await db.execute(
          "INSERT INTO ifd_email_tokens (token_hash,participant_id,purpose,created_at,expires_at) VALUES (?,?,'verify_email',NOW(3),DATE_ADD(NOW(3), INTERVAL 24 HOUR))",
          [tokenHash, result.insertId]
        );
        await db.execute(
          "INSERT INTO ifd_trace_events (actor_participant_id,subject_type,subject_id,action,event_metadata,created_at) VALUES (?, 'participant', ?, 'participant.registered', JSON_OBJECT('verification_required', true), NOW(3))",
          [result.insertId, result.insertId]
        );
        return { participantId: result.insertId, verificationToken };
      }));
    },

    async resendVerification(email) {
      const normalized = normalizeEmail(email);
      const [rows] = await withDb(db => db.execute(
        "SELECT participant_id,email FROM ifd_participants WHERE email_normalized=? AND account_status='pending_verification' LIMIT 1",
        [normalized]
      ));
      if (!rows.length) return null;
      const verificationToken = newToken();
      await withDb(db => transaction(db, async () => {
        await db.execute(
          "UPDATE ifd_email_tokens SET consumed_at=NOW(3) WHERE participant_id=? AND purpose='verify_email' AND consumed_at IS NULL",
          [rows[0].participant_id]
        );
        await db.execute(
          "INSERT INTO ifd_email_tokens (token_hash,participant_id,purpose,created_at,expires_at) VALUES (?,?,'verify_email',NOW(3),DATE_ADD(NOW(3), INTERVAL 24 HOUR))",
          [sha256(verificationToken), rows[0].participant_id]
        );
      }));
      return { email: rows[0].email, verificationToken };
    },

    async verifyEmail(token) {
      if (typeof token !== "string" || token.length < 32 || token.length > 128) return false;
      return withDb(db => transaction(db, async () => {
        const [rows] = await db.execute(
          "SELECT participant_id FROM ifd_email_tokens WHERE token_hash=? AND purpose='verify_email' AND consumed_at IS NULL AND expires_at > NOW(3) FOR UPDATE",
          [sha256(token)]
        );
        if (!rows.length) return false;
        const participantId = rows[0].participant_id;
        await db.execute("UPDATE ifd_email_tokens SET consumed_at=NOW(3) WHERE token_hash=?", [sha256(token)]);
        await db.execute("UPDATE ifd_participants SET account_status='active',email_verified_at=NOW(3),updated_at=NOW(3) WHERE participant_id=? AND account_status='pending_verification'", [participantId]);
        await db.execute(
          "INSERT INTO ifd_trace_events (actor_participant_id,subject_type,subject_id,action,event_metadata,created_at) VALUES (?, 'participant', ?, 'participant.email_verified', JSON_OBJECT(), NOW(3))",
          [participantId, participantId]
        );
        return true;
      }));
    },

    async requestPasswordReset(email) {
      const normalized = normalizeEmail(email);
      const [rows] = await withDb(db => db.execute(
        "SELECT participant_id,email FROM ifd_participants WHERE email_normalized=? AND account_status IN ('active','pending_verification') LIMIT 1",
        [normalized]
      ));
      if (!rows.length) return null;
      const participant = rows[0];
      const resetToken = newToken();
      await withDb(db => transaction(db, async () => {
        await db.execute(
          "UPDATE ifd_email_tokens SET consumed_at=NOW(3) WHERE participant_id=? AND purpose='reset_password' AND consumed_at IS NULL",
          [participant.participant_id]
        );
        await db.execute(
          "INSERT INTO ifd_email_tokens (token_hash,participant_id,purpose,created_at,expires_at) VALUES (?,?,'reset_password',NOW(3),DATE_ADD(NOW(3), INTERVAL 1 HOUR))",
          [sha256(resetToken), participant.participant_id]
        );
      }));
      return { email: participant.email, resetToken };
    },

    async resetPassword({ token, password }) {
      if (typeof token !== "string" || token.length < 32 || token.length > 128) return false;
      const passwordHash = await hashPassword(password);
      const tokenHash = sha256(token);
      return withDb(db => transaction(db, async () => {
        const [rows] = await db.execute(
          "SELECT participant_id FROM ifd_email_tokens WHERE token_hash=? AND purpose='reset_password' AND consumed_at IS NULL AND expires_at > NOW(3) FOR UPDATE",
          [tokenHash]
        );
        if (!rows.length) return false;
        const participantId = rows[0].participant_id;
        await db.execute(
          "UPDATE ifd_participants SET password_hash=?,updated_at=NOW(3) WHERE participant_id=? AND account_status IN ('active','pending_verification')",
          [passwordHash, participantId]
        );
        await db.execute(
          "UPDATE ifd_email_tokens SET consumed_at=NOW(3) WHERE participant_id=? AND purpose='reset_password' AND consumed_at IS NULL",
          [participantId]
        );
        await db.execute(
          "UPDATE ifd_auth_sessions SET revoked_at=NOW(3) WHERE participant_id=? AND revoked_at IS NULL",
          [participantId]
        );
        await db.execute(
          "INSERT INTO ifd_trace_events (actor_participant_id,subject_type,subject_id,action,event_metadata,created_at) VALUES (?, 'participant', ?, 'participant.password_reset', JSON_OBJECT(), NOW(3))",
          [participantId, participantId]
        );
        return true;
      }));
    },

    async authenticate({ email, password }) {
      const normalized = normalizeEmail(email);
      if (typeof password !== "string" || password.length > 256) return null;
      const [rows] = await withDb(db => db.execute(
        "SELECT participant_id,display_name,password_hash,account_status FROM ifd_participants WHERE email_normalized=? LIMIT 1",
        [normalized]
      ));
      if (!rows.length || !(await verifyPassword(password, rows[0].password_hash))) return null;
      if (rows[0].account_status !== "active") {
        const error = new Error("Email verification is required before signing in.");
        error.code = "EMAIL_NOT_VERIFIED";
        throw error;
      }
      return { participantId: rows[0].participant_id, displayName: rows[0].display_name };
    },

    async createSession(participantId) {
      const rawToken = newToken();
      const expiresAt = new Date(now().getTime() + SESSION_TTL_MS);
      const [result] = await withDb(db => db.execute(
        "INSERT INTO ifd_auth_sessions (session_token_hash,participant_id,created_at,expires_at) SELECT ?,participant_id,NOW(3),? FROM ifd_participants WHERE participant_id=? AND account_status='active'",
        [sha256(rawToken), expiresAt, participantId]
      ));
      if (result.affectedRows !== 1) {
        const error = new Error("An active participant account is required to create a session.");
        error.code = "PARTICIPANT_NOT_ACTIVE";
        throw error;
      }
      return { token: rawToken, expiresAt };
    },

    async getSession(rawToken) {
      if (typeof rawToken !== "string" || rawToken.length < 32 || rawToken.length > 128) return null;
      const [rows] = await withDb(db => db.execute(
        "SELECT p.participant_id,p.display_name,EXISTS(SELECT 1 FROM ifd_participant_roles pr WHERE pr.participant_id=p.participant_id AND pr.role='moderator') AS is_moderator FROM ifd_auth_sessions s INNER JOIN ifd_participants p ON p.participant_id=s.participant_id WHERE s.session_token_hash=? AND s.revoked_at IS NULL AND s.expires_at > NOW(3) AND p.account_status='active' LIMIT 1",
        [sha256(rawToken)]
      ));
      return rows[0] || null;
    },

    async revokeSession(rawToken) {
      if (typeof rawToken !== "string" || rawToken.length < 32 || rawToken.length > 128) return;
      await withDb(db => db.execute(
        "UPDATE ifd_auth_sessions SET revoked_at=NOW(3) WHERE session_token_hash=? AND revoked_at IS NULL",
        [sha256(rawToken)]
      ));
    }
  };
}

module.exports = {
  createConfessionalAuth, normalizeEmail, hashPassword, verifyPassword,
  SESSION_TTL_MS, VERIFY_TTL_MS, sha256
};
