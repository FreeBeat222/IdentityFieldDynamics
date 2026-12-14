function parseBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === "") return fallback;
  if (value === true || value === "true" || value === "1") return true;
  if (value === false || value === "false" || value === "0") return false;
  throw new TypeError("SMTP boolean settings must be true or false.");
}

function createMailTransport({ nodemailer, env = process.env }) {
  if (!nodemailer || typeof nodemailer.createTransport !== "function") {
    throw new TypeError("A Nodemailer-compatible implementation is required.");
  }
  const port = Number(env.SMTP_PORT || 25);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new TypeError("SMTP_PORT must be a valid TCP port.");
  }
  const username = env.SMTP_USER;
  const password = env.SMTP_PASSWORD || env.SMTP_PASS;
  if ((username && !password) || (!username && password)) {
    throw new TypeError("SMTP_USER and SMTP_PASSWORD must be configured together.");
  }

  const host = env.SMTP_HOST || "localhost";
  const options = {
    host,
    port,
    secure: parseBoolean(env.SMTP_SECURE, port === 465),
    requireTLS: parseBoolean(env.SMTP_REQUIRE_TLS, false),
    ignoreTLS: parseBoolean(env.SMTP_IGNORE_TLS, host === "localhost" && port === 25)
  };
  if (username && password) options.auth = { user: username, pass: password };
  if ((options.secure && options.requireTLS) || (options.requireTLS && options.ignoreTLS)) {
    throw new TypeError("SMTP_SECURE, SMTP_REQUIRE_TLS, and SMTP_IGNORE_TLS contain conflicting settings.");
  }
  return nodemailer.createTransport(options);
}

module.exports = { createMailTransport };
