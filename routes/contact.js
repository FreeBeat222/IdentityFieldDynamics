const path = require("node:path");

function registerContactRoutes(app, { mailTransport, isGoDaddyGatewayEnabled }) {
// CONTACT US is a direct-email channel, separate from Research Intake.
const contactRate = new Map();
app.get("/contact", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.sendFile(require("path").join(__dirname, "public", "contact.html"));
});
app.post("/api/contact", async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const previous = contactRate.get(ip);
  if (!previous || previous.resetAt <= now) {
    contactRate.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
  } else {
    previous.count += 1;
    if (previous.count > 5) {
      return res.status(429).json({ error: "Too many messages. Please try again later." });
    }
  }
  if (contactRate.size > 5000) {
    for (const [key, value] of contactRate) if (value.resetAt <= now) contactRate.delete(key);
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();
  if (!name || name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      subject.length < 2 || subject.length > 160 ||
      message.length < 5 || message.length > 5000) {
    return res.status(400).json({ error: "Please provide your name, a valid reply email, a subject, and a message (5–5000 characters)." });
  }

  const sender = process.env.CONTACT_EMAIL_FROM || process.env.CONFESSIONAL_EMAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER;
  const recipient = process.env.CONTACT_TO || process.env.RESEARCH_TO || "research@identityfielddynamics.com";
  if (!sender && !isGoDaddyGatewayEnabled(process.env)) {
    return res.status(503).json({ error: "The contact email service is not configured yet. Please try again later." });
  }
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  try {
    await mailTransport().sendMail({
      from: sender || undefined,
      to: recipient,
      replyTo: email,
      subject: "IFD Contact: " + subject,
      text: "CONTACT US\n\nName: " + name + "\nReply email: " + email + "\nSubject: " + subject + "\n\nMessage:\n" + message,
      html: "<h2>CONTACT US</h2><p><strong>Name:</strong> " + escapeHtml(name) +
        "</p><p><strong>Reply email:</strong> " + escapeHtml(email) +
        "</p><p><strong>Subject:</strong> " + escapeHtml(subject) +
        "</p><h3>Message</h3><p>" + escapeHtml(message).replace(/\n/g, "<br>") + "</p>"
    });
    return res.status(200).json({ ok: true, message: "Your message has been sent." });
  } catch (error) {
    console.error("Contact email delivery failed:", error && error.message ? error.message : "unknown error");
    return res.status(502).json({ error: "Your message could not be sent right now. Please try again later." });
  }
});

}

module.exports = { registerContactRoutes };
