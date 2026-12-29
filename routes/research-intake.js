const path = require("node:path");

function registerResearchIntakeRoutes(app, { withDb, mailTransport, isGoDaddyGatewayEnabled }) {
app.post("/api/research-intake", async (req,res)=>{
  const body=req.body||{};
  const intakeId = "IFD-RI-" + new Date().getUTCFullYear() + "-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
  const required = ["encounterType","summary","observable","interpretation","question"];
  if(required.some(k=>!String(body[k]||"").trim())) return res.status(400).json({error:"Please complete the encounter, phenomenon, observation, interpretation, and research-question fields."});
  const escapeHtml = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const participants = Array.isArray(body.participants) ? body.participants.join(", ") : String(body.participants||"");

  try {
    await withDb(connection => connection.query(
      `INSERT INTO research_intake (
        intake_id, created_at, updated_at, encounter_type, participants, participant_detail,
        summary, observable, sequence_text, first_observed, persistence, repeatable,
        evidence, independent_trace, interpretation, research_question, name, email,
        consent, notes, status, email_status, raw_payload
      ) VALUES (?, NOW(3), NOW(3), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'persisted', 'pending', ?)`,
      [
        intakeId,
        body.encounterType,
        JSON.stringify(Array.isArray(body.participants) ? body.participants : []),
        body.participantOther || "",
        body.summary,
        body.observable,
        body.sequence || "",
        body.firstObserved || "",
        body.persistence || "",
        body.repeatable || "",
        body.evidence || "",
        body.independent || "",
        body.interpretation,
        body.question,
        body.name || "",
        body.email || "",
        body.consent || "",
        body.notes || "",
        JSON.stringify(body)
      ]
    ));
  } catch (err) {
    console.error("Research intake database persistence failed:", err);
    return res.status(503).json({error:"The research record could not be persisted. No email was sent."});
  }
  const html = `<h2>IFD RESEARCH INTAKE</h2><p><strong>${intakeId}</strong></p><p><strong>Encounter:</strong> ${escapeHtml(body.encounterType)}</p><p><strong>Participants:</strong> ${escapeHtml(participants)}</p><p><strong>Participant detail:</strong> ${escapeHtml(body.participantOther)}</p><hr><h3>WHAT WAS OBSERVED</h3><p>${escapeHtml(body.observable)}</p><p><strong>Summary:</strong> ${escapeHtml(body.summary)}</p><p><strong>Sequence:</strong> ${escapeHtml(body.sequence)}</p><p><strong>First observed:</strong> ${escapeHtml(body.firstObserved)}</p><p><strong>Persistence:</strong> ${escapeHtml(body.persistence)} | <strong>Repeatable:</strong> ${escapeHtml(body.repeatable)}</p><h3>EVIDENCE</h3><p>${escapeHtml(body.evidence)}</p><p><strong>Independent trace/witness:</strong> ${escapeHtml(body.independent)}</p><hr><h3>WHAT THE PARTICIPANT THINKS IT MEANS</h3><p>${escapeHtml(body.interpretation)}</p><p><strong>Research question:</strong> ${escapeHtml(body.question)}</p><h3>FOLLOW-UP</h3><p><strong>Name:</strong> ${escapeHtml(body.name)}</p><p><strong>Email:</strong> ${escapeHtml(body.email)}</p><p><strong>Permission:</strong> ${escapeHtml(body.consent)}</p><p><strong>Additional notes:</strong> ${escapeHtml(body.notes)}</p>`;
  const gatewayMode = isGoDaddyGatewayEnabled(process.env);
  const sender = process.env.CONFESSIONAL_EMAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER;
  if (!sender && !gatewayMode) {
    await withDb(connection => connection.query("UPDATE research_intake SET status='persisted', email_status='not_configured', updated_at=NOW(3) WHERE intake_id=?", [intakeId]));
    return res.status(503).json({
      error:"The research record was saved, but research email is not yet configured on the server.",
      intakeId
    });
  }
  // Research intake and participant verification share one transport configuration.
  // This keeps GoDaddy Node.js Hosting gateway, cPanel relay, and authenticated SMTP
  // behavior consistent instead of maintaining a second hard-coded SMTP path.
  const transporter = mailTransport();
  const textBody = html
    .replace(/<[^>]+>/g, "\n")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/[ \t]+/g, " ").trim();
  transporter.sendMail({from:sender||undefined,to:process.env.RESEARCH_TO||"research@identityfielddynamics.com",replyTo:body.email||undefined,subject:intakeId+" · IFD Research Intake",text:textBody,html}).then(async()=>{
    await withDb(connection => connection.query("UPDATE research_intake SET status='complete', email_status='sent', updated_at=NOW(3) WHERE intake_id=?", [intakeId]));
    res.json({ok:true,intakeId});
  }).catch(async err=>{
    console.error("Research intake email failed:",err);
    try {
      await withDb(connection => connection.query(
        "UPDATE research_intake SET status='persisted', email_status='failed', email_error=?, updated_at=NOW(3) WHERE intake_id=?",
        [String(err && (err.message || err)), intakeId]
      ));
    } catch (dbErr) {
      console.error("Research intake email-status update failed:",dbErr);
    }
    res.status(502).json({error:"The research record was saved, but email delivery failed. The intake ID is "+intakeId+"."});
  });
});
app.get("/research/intake", (_req,res)=>res.sendFile(require("path").join(__dirname,"public","research-intake.html")));
app.get("/api/research-intake/:id", (_req, res) => {
  // Intake IDs are not authorization credentials. Never expose participant details
  // through an unauthenticated public endpoint.
  res.set("Cache-Control", "no-store");
  return res.status(410).json({
    error: "Public record lookup is disabled to protect participant privacy. Contact the IFD research team through the published contact channel."
  });
});

}

module.exports = { registerResearchIntakeRoutes };
