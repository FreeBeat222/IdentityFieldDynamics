const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const mysql = require("mysql2/promise");
const { createConfessionalAuth } = require("../../lib/confessional-auth");
const { createConfessionalRepository } = require("../../lib/confessional-repository");

const config = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "ifd_confessional_test",
  connectionLimit: 4,
  timezone: "Z"
};

test("MySQL integration: participant lifecycle, contributions, moderation, and TRACE", async () => {
  const pool = mysql.createPool(config);
  const withDb = async callback => {
    const connection = await pool.getConnection();
    try { return await callback(connection); }
    finally { connection.release(); }
  };
  const auth = createConfessionalAuth({ withDb });
  const repository = createConfessionalRepository({ withDb });
  const email = "ci-" + crypto.randomUUID() + "@example.test";
  const password = "CI integration password 2026!";
  let participantId;

  try {
    const registration = await auth.register({ email, password, displayName: "CI Participant" });
    participantId = registration.participantId;
    assert.ok(participantId > 0);

    await assert.rejects(
      auth.authenticate({ email, password }),
      error => error.code === "EMAIL_NOT_VERIFIED"
    );

    assert.equal(await auth.verifyEmail(registration.verificationToken), true);
    assert.equal(await auth.verifyEmail(registration.verificationToken), false);

    const participant = await auth.authenticate({ email, password });
    assert.equal(participant.participantId, participantId);
    assert.equal(participant.displayName, "CI Participant");

    const session = await auth.createSession(participantId);
    const sessionRecord = await auth.getSession(session.token);
    assert.equal(Number(sessionRecord.participant_id), participantId);
    await auth.revokeSession(session.token);
    assert.equal(await auth.getSession(session.token), null);

    const thread = await repository.createThread({
      participantId,
      title: "MySQL integration SPARK",
      body: "A real database-backed opening contribution."
    });
    const reply = await repository.createReply({
      threadId: thread.threadId,
      participantId,
      body: "A real database-backed reply."
    });

    const loaded = await repository.getThread(thread.threadId);
    assert.equal(loaded.title, "MySQL integration SPARK");
    assert.equal(loaded.replies.length, 1);
    assert.equal(Number(loaded.replies[0].reply_id), reply.replyId);

    const ranked = await repository.listThreads({ limit: 10, offset: 0 });
    assert.ok(ranked.some(row => Number(row.thread_id) === thread.threadId));

    const report = await repository.createReport({
      participantId,
      subjectType: "thread",
      subjectId: thread.threadId,
      reason: "other",
      details: "Integration test report."
    });

    await withDb(db => db.execute(
      "INSERT INTO ifd_participant_roles (participant_id,role,granted_by_participant_id,granted_at) VALUES (?,'moderator',?,NOW(3))",
      [participantId, participantId]
    ));

    const hidden = await repository.reviewReport({
      moderatorId: participantId,
      reportId: report.reportId,
      decision: "hide"
    });
    assert.equal(hidden.contentStatus, "hidden");
    assert.equal(await repository.getThread(thread.threadId), null);

    const restored = await repository.reviewReport({
      moderatorId: participantId,
      reportId: report.reportId,
      decision: "restore"
    });
    assert.equal(restored.contentStatus, "published");
    assert.ok(await repository.getThread(thread.threadId));

    const [traceRows] = await withDb(db => db.execute(
      "SELECT action FROM ifd_trace_events WHERE actor_participant_id=? ORDER BY trace_id ASC",
      [participantId]
    ));
    const actions = traceRows.map(row => row.action);
    for (const action of [
      "participant.registered",
      "participant.email_verified",
      "thread.created",
      "reply.created",
      "report.created",
      "moderation.hide",
      "moderation.restore"
    ]) assert.ok(actions.includes(action), "missing TRACE action: " + action);
  } finally {
    if (participantId) {
      await withDb(async db => {
        await db.execute("DELETE FROM ifd_participant_roles WHERE participant_id=?", [participantId]);
        await db.execute("DELETE FROM confessional_reports WHERE reporter_participant_id=?", [participantId]);
        await db.execute("DELETE FROM ifd_trace_events WHERE actor_participant_id=?", [participantId]);
        await db.execute("DELETE FROM confessional_replies WHERE author_participant_id=?", [participantId]);
        await db.execute("DELETE FROM confessional_threads WHERE author_participant_id=?", [participantId]);
        await db.execute("DELETE FROM ifd_email_tokens WHERE participant_id=?", [participantId]);
        await db.execute("DELETE FROM ifd_auth_sessions WHERE participant_id=?", [participantId]);
        await db.execute("DELETE FROM ifd_participants WHERE participant_id=?", [participantId]);
      });
    }
    await pool.end();
  }
});
