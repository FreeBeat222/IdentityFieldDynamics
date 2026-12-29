const path = require("node:path");
const { createResearchConsoleAuth, SESSION_TTL_MS } = require("../lib/research-console-auth");

function registerResearchConsoleRoutes(app, { researchIntake, sameOrigin, rateLimit, parseBoundedInteger }) {
  const researchConsoleAuth = createResearchConsoleAuth({ secret: process.env.IFD_RESEARCH_ADMIN_PASSWORD });
  const RESEARCH_ADMIN_TTL_MS = SESSION_TTL_MS;
  const RESEARCH_ADMIN_COOKIE = "ifd_research_admin";
  function readNamedCookie(req, name) {
    const header = req.headers.cookie || "";
    for (const part of header.split(";")) {
      const index = part.indexOf("=");
      if (index > 0 && part.slice(0, index).trim() === name) {
        try { return decodeURIComponent(part.slice(index + 1).trim()); } catch (_) { return ""; }
      }
    }
    return "";
  }
  function setResearchAdminCookie(res, token) {
    const secure = process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test" ? "" : "; Secure";
    res.setHeader("Set-Cookie", RESEARCH_ADMIN_COOKIE + "=" + encodeURIComponent(token) +
      "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" + Math.floor(RESEARCH_ADMIN_TTL_MS / 1000) + secure);
  }
  function clearResearchAdminCookie(res) {
    const secure = process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test" ? "" : "; Secure";
    res.setHeader("Set-Cookie", RESEARCH_ADMIN_COOKIE + "=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0" + secure);
  }
  function requireResearchAdmin(req, res, next) {
    if (!researchConsoleAuth.isConfigured()) {
      return res.status(503).json({ error: "Research administrator access has not been configured by the site owner." });
    }
    if (!researchConsoleAuth.verifySession(readNamedCookie(req, RESEARCH_ADMIN_COOKIE))) {
      return res.status(401).json({ error: "Administrator sign-in is required." });
    }
    next();
  }
// The Research Database Console uses a site-owner credential stored only in GoDaddy environment settings.
// Its signed, short-lived HttpOnly session is independent of public participant accounts.
// All record reads use the existing application DB pool and existing research_intake table.
const csvCell = value => {
  const raw = value === null || value === undefined ? "" :
    (typeof value === "object" ? JSON.stringify(value) : String(value));
  // Neutralize spreadsheet formula injection while preserving the underlying text.
  const firstCode = raw.charCodeAt(0);
  const safe = raw.length && (["=", "+", "-", "@"].includes(raw[0]) || firstCode === 9 || firstCode === 13) ? "'" + raw : raw;
  return '"' + safe.replace(/"/g, '""') + '"';
};
app.get("/research/console", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.sendFile(require("path").join(__dirname, "public", "research-console.html"));
});
app.post("/api/research-console/login", sameOrigin, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  if (!rateLimit("research-admin-login:" + ip, 5, 15 * 60 * 1000)) {
    return res.status(429).json({ error: "Too many sign-in attempts. Try again later." });
  }
  if (!researchConsoleAuth.isConfigured()) {
    return res.status(503).json({ error: "Administrator access is not configured. The site owner must set IFD_RESEARCH_ADMIN_PASSWORD in GoDaddy." });
  }
  const password = authInput(req).password;
  if (!researchConsoleAuth.authenticate(password)) {
    return res.status(401).json({ error: "The administrator password is incorrect." });
  }
  const session = researchConsoleAuth.createSession();
  setResearchAdminCookie(res, session.token);
  res.set("Cache-Control", "no-store").json({ ok: true, expiresAt: new Date(session.expiresAt).toISOString() });
});
app.get("/api/research-console/session", requireResearchAdmin, (_req, res) => {
  res.set("Cache-Control", "no-store").json({ authenticated: true });
});
app.post("/api/research-console/logout", sameOrigin, (_req, res) => {
  clearResearchAdminCookie(res);
  res.set("Cache-Control", "no-store").json({ ok: true });
});
app.get("/api/research-console/records", requireResearchAdmin, async (req, res) => {
  const limit = parseBoundedInteger(req.query.limit, 25, 1, 100);
  const offset = parseBoundedInteger(req.query.offset, 0, 0, 1000000);
  if (limit === null || offset === null) return res.status(400).json({ error: "Invalid pagination values." });
  try {
    const result = await researchIntake.list({ search: typeof req.query.search === "string" ? req.query.search : "", limit, offset });
    res.set("Cache-Control", "no-store").json(result);
  } catch (error) {
    if (error instanceof TypeError) return res.status(400).json({ error: error.message });
    console.error("Research console listing failed:", error);
    res.status(503).json({ error: "Research records are temporarily unavailable." });
  }
});
app.get("/api/research-console/records/:id", requireResearchAdmin, async (req, res) => {
  try {
    const record = await researchIntake.get(req.params.id);
    if (!record) return res.status(404).json({ error: "Research Intake record not found." });
    res.set("Cache-Control", "no-store").json({ record });
  } catch (error) {
    if (error instanceof TypeError) return res.status(400).json({ error: error.message });
    console.error("Research console record retrieval failed:", error);
    res.status(503).json({ error: "The research record is temporarily unavailable." });
  }
});
app.get("/api/research-console/summary", requireResearchAdmin, async (_req, res) => {
  try {
    const summary = await researchIntake.summary();
    res.set("Cache-Control", "no-store").json({ summary });
  } catch (error) {
    console.error("Research console summary failed:", error);
    res.status(503).json({ error: "Research analysis is temporarily unavailable." });
  }
});
app.get("/api/research-console/report.json", requireResearchAdmin, async (_req, res) => {
  try {
    const summary = await researchIntake.summary();
    res.set("Cache-Control", "no-store");
    res.set("Content-Disposition", 'attachment; filename="ifd-research-intake-summary.json"');
    res.json({ format: "IFD Research Intake descriptive report", version: 1, generated_at: new Date().toISOString(), summary });
  } catch (error) {
    console.error("Research console report export failed:", error);
    res.status(503).json({ error: "The research report could not be generated." });
  }
});
app.get("/api/research-console/export.json", requireResearchAdmin, async (_req, res) => {
  try {
    const records = await researchIntake.exportAll({ search: typeof _req.query.search === "string" ? _req.query.search : "" });
    res.set("Cache-Control", "no-store");
    res.set("Content-Disposition", 'attachment; filename="ifd-research-intake-backup.json"');
    res.json({ format: "IFD Research Intake backup", version: 1, exported_at: new Date().toISOString(), record_count: records.length, records });
  } catch (error) {
    if (error.code === "EXPORT_LIMIT") return res.status(413).json({ error: error.message });
    console.error("Research console JSON export failed:", error);
    res.status(503).json({ error: "The research backup could not be generated." });
  }
});
app.get("/api/research-console/export.csv", requireResearchAdmin, async (_req, res) => {
  try {
    const records = await researchIntake.exportAll({ search: typeof _req.query.search === "string" ? _req.query.search : "" });
    const fields = ["intake_id","created_at","updated_at","encounter_type","participants","participant_detail","summary","observable","sequence_text","first_observed","persistence","repeatable","evidence","independent_trace","interpretation","research_question","name","email","consent","notes","status","email_status","email_error","raw_payload"];
    const lines = [fields.join(",")];
    for (const record of records) lines.push(fields.map(field => csvCell(record[field])).join(","));
    res.set("Cache-Control", "no-store");
    res.set("Content-Type", "text/csv; charset=utf-8");
    res.set("Content-Disposition", 'attachment; filename="ifd-research-intake-export.csv"');
    res.send("\uFEFF" + lines.join("\r\n"));
  } catch (error) {
    if (error.code === "EXPORT_LIMIT") return res.status(413).json({ error: error.message });
    console.error("Research console CSV export failed:", error);
    res.status(503).json({ error: "The research export could not be generated." });
  }
});


}

module.exports = { registerResearchConsoleRoutes };
