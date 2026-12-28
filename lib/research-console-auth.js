const crypto = require("node:crypto");

const SESSION_TTL_MS = 4 * 60 * 60 * 1000;
const MIN_SECRET_LENGTH = 32;

function digest(value) {
  return crypto.createHash("sha256").update(String(value)).digest();
}

function createResearchConsoleAuth({ secret, now = () => Date.now() } = {}) {
  const configuredSecret = typeof secret === "string" ? secret : "";

  function configured() {
    return configuredSecret.length >= MIN_SECRET_LENGTH;
  }

  function signature(expiresAt) {
    return crypto.createHmac("sha256", configuredSecret)
      .update(String(expiresAt))
      .digest("base64url");
  }

  return {
    isConfigured: configured,

    authenticate(password) {
      if (!configured() || typeof password !== "string" || password.length > 512) return false;
      return crypto.timingSafeEqual(digest(password), digest(configuredSecret));
    },

    createSession() {
      if (!configured()) throw new Error("Research administrator authentication is not configured.");
      const expiresAt = now() + SESSION_TTL_MS;
      return { token: String(expiresAt) + "." + signature(expiresAt), expiresAt };
    },

    verifySession(token) {
      if (!configured() || typeof token !== "string" || token.length > 256) return false;
      const parts = token.split(".");
      if (parts.length !== 2 || !/^\d{10,16}$/.test(parts[0])) return false;
      const expiresAt = Number(parts[0]);
      const current = now();
      if (!Number.isSafeInteger(expiresAt) || expiresAt <= current || expiresAt > current + SESSION_TTL_MS + 5000) return false;
      const expected = Buffer.from(signature(expiresAt));
      const supplied = Buffer.from(parts[1]);
      return expected.length === supplied.length && crypto.timingSafeEqual(expected, supplied);
    }
  };
}

module.exports = { createResearchConsoleAuth, SESSION_TTL_MS, MIN_SECRET_LENGTH };
