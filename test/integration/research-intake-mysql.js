const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const mysql = require("mysql2/promise");
const { createResearchIntakeRepository } = require("../../lib/research-intake-repository");

const config = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "ifd_confessional_test",
  connectionLimit: 4,
  timezone: "Z"
};

test("MySQL integration: Research Intake listing, search, inspection, analysis, and export", async () => {
  const pool = mysql.createPool(config);
  const withDb = async callback => {
    const connection = await pool.getConnection();
    try { return await callback(connection); }
    finally { connection.release(); }
  };
  const repository = createResearchIntakeRepository({ withDb });
  const intakeId = "IFD-RI-CI-" + crypto.randomUUID();
  const payload = {
    encounterType: "CI integration encounter",
    summary: "A real MySQL Research Intake record.",
    observable: "A directly observed integration-test event.",
    interpretation: "A separate submitter interpretation.",
    question: "Can the console retrieve this record?"
  };

  try {
    await withDb(db => db.query(`
      CREATE TABLE IF NOT EXISTS research_intake (
        intake_id VARCHAR(64) PRIMARY KEY,
        created_at DATETIME(3) NOT NULL,
        updated_at DATETIME(3) NOT NULL,
        encounter_type VARCHAR(255) NOT NULL,
        participants JSON,
        participant_detail TEXT,
        summary TEXT NOT NULL,
        observable TEXT NOT NULL,
        sequence_text TEXT,
        first_observed VARCHAR(255),
        persistence VARCHAR(255),
        repeatable VARCHAR(255),
        evidence TEXT,
        independent_trace VARCHAR(255),
        interpretation TEXT NOT NULL,
        research_question TEXT NOT NULL,
        name VARCHAR(255),
        email VARCHAR(320),
        consent VARCHAR(255),
        notes TEXT,
        status VARCHAR(64) NOT NULL DEFAULT 'persisted',
        email_status VARCHAR(64) NOT NULL DEFAULT 'pending',
        email_error TEXT,
        raw_payload JSON
      )
    `));

    await withDb(db => db.execute(
      `INSERT INTO research_intake (
        intake_id, created_at, updated_at, encounter_type, participants,
        participant_detail, summary, observable, sequence_text, first_observed,
        persistence, repeatable, evidence, independent_trace, interpretation,
        research_question, name, email, consent, notes, status, email_status, raw_payload
      ) VALUES (?, NOW(3), NOW(3), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'complete', 'sent', ?)`,
      [
        intakeId, payload.encounterType, JSON.stringify(["CI runner", "MySQL"]),
        "", payload.summary, payload.observable, "Observe → record", "CI",
        "Persisted", "Repeatable", "Automated integration assertion", "CI database",
        payload.interpretation, payload.question, "CI Test", "ci@example.test",
        "No follow-up", "Integration fixture", JSON.stringify(payload)
      ]
    ));

    const page = await repository.list({ search: intakeId, limit: 10, offset: 0 });
    assert.equal(page.total, 1);
    assert.equal(page.records[0].intake_id, intakeId);
    assert.deepEqual(page.records[0].participants, ["CI runner", "MySQL"]);

    const record = await repository.get(intakeId);
    assert.equal(record.observable, payload.observable);
    assert.equal(record.interpretation, payload.interpretation);
    assert.equal(record.research_question, payload.question);
    assert.deepEqual(record.raw_payload, payload);

    const summary = await repository.summary();
    assert.ok(summary.total >= 1);
    assert.ok(summary.encounter_types.some(item => item.label === payload.encounterType));
    assert.ok(summary.persistence.some(item => item.label === "Persisted"));
    assert.ok(summary.repeatability.some(item => item.label === "Repeatable"));

    const backup = await repository.exportAll({ search: intakeId });
    assert.equal(backup.length, 1);
    assert.equal(backup[0].intake_id, intakeId);
    assert.deepEqual(backup[0].raw_payload, payload);
  } finally {
    await withDb(db => db.execute("DELETE FROM research_intake WHERE intake_id=?", [intakeId]));
    await pool.end();
  }
});
