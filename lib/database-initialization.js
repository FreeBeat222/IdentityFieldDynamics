const fs = require("node:fs");
const path = require("node:path");
const { applySqlMigration } = require("./sql-migration");

async function initializeDatabase({ withDb }) {
  await withDb(async connection => {
    await connection.query(`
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
    `);

    // THE CONFESSIONAL schema is additive and idempotent. Apply it through
    // the same authenticated application connection used by live requests.
    // Startup fails visibly if any required table cannot be created.
    const migrationPath = path.join(
      __dirname,
      "..",
      "migrations",
      "2026-12-14-001-confessional-core.sql"
    );
    const migrationSql = fs.readFileSync(migrationPath, "utf8");
    const statementCount = await applySqlMigration({
      sql: migrationSql,
      query: statement => connection.query(statement)
    });
    console.log("Confessional schema verified (" + statementCount + " migration statements).");
  });
}

module.exports = { initializeDatabase };
