function parseBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === "") return fallback;
  if (value === true || value === "true" || value === "1") return true;
  if (value === false || value === "false" || value === "0") return false;
  throw new TypeError("SMTP boolean settings must be true or false.");
}

function isLoopbackHost(host) {
  const normalized = String(host || "").toLowerCase().replace(/^\\[|\\]$/g, "");
  return normalized === "localhost" || normalized === "127.0.0.1" ||
    normalized === "::1" || normalized === "0:0:0:0:0:0:0:1";
}

function isDeniedLoopback465Connection(error, host, port) {
  return port === 465 && isLoopbackHost(host) &&
    error && (error.code === "EACCES" || error.originalCode === "EACCES") &&
    error.syscall === "connect" && Number(error.port) === 465 &&
    isLoopbackHost(error.address || host);
}

function createMailTransport({ nodemailer, env = process.env, fetchImpl = globalThis.fetch }) {
  const gatewayMode = env.EMAIL_TRANSPORT === "godaddy-gateway" ||
    env.GODADDY_EMAIL_GATEWAY === "true";

  if (gatewayMode) {
    if (typeof fetchImpl !== "function") {
      throw new TypeError("A fetch implementation is required for the GoDaddy email gateway.");
    }
    const endpoint = env.GODADDY_EMAIL_GATEWAY_URL || "http://127.0.0.1:2525/api/email/send";
    return {
      async sendMail(message) {
        const to = Array.isArray(message.to) ? message.to : [message.to];
        const payload = {
          to: to.filter(Boolean),
          subject: message.subject,
          text: message.text,
          html: message.html
        };
        if (message.from) payload.from = message.from;
        if (message.replyTo) payload.replyTo = message.replyTo;
        const response = await fetchImpl(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload)
        });
        let result;
        try { result = await response.json(); } catch (_) { result = null; }
        if (!response.ok || !result || result.success !== true) {
          const reason = result && (result.error || result.message);
          throw new Error("GoDaddy email gateway rejected the message" +
            (reason ? ": " + reason : "") + " (HTTP " + response.status + ").");
        }
        return { messageId: result.messageId || undefined, accepted: payload.to };
      }
    };
  }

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

  const primaryTransport = nodemailer.createTransport(options);

  // GoDaddy cPanel documents its application relay on localhost:25. Some
  // deployments have stale mailbox-client settings pointing at loopback:465;
  // the hosting OS can reject that socket with EACCES before SMTP begins.
  // Retry only that exact failure, and only when no mailbox credentials were
  // configured. Never downgrade an authenticated or non-loopback SMTP route.
  if (!username && isLoopbackHost(host) && port === 465) {
    const cpanelRelay = nodemailer.createTransport({
      host: "localhost",
      port: 25,
      secure: false,
      requireTLS: false,
      ignoreTLS: true
    });
    return {
      async sendMail(message) {
        try {
          return await primaryTransport.sendMail(message);
        } catch (error) {
          if (!isDeniedLoopback465Connection(error, host, port)) throw error;
          return cpanelRelay.sendMail(message);
        }
      }
    };
  }

  return primaryTransport;
}

module.exports = {
  createMailTransport,
  isGoDaddyGatewayEnabled: env =>
    env.EMAIL_TRANSPORT === "godaddy-gateway" || env.GODADDY_EMAIL_GATEWAY === "true"
};
