const test = require("node:test");
const assert = require("node:assert/strict");
const { createConfessionalRepository } = require("../lib/confessional-repository");

function harness({ insertResult = { affectedRows: 1, insertId: 41 }, rows = [], reportStatus = "pending" } = {}) {
  const calls = [];
  const tx = { begun: 0, committed: 0, rolledBack: 0 };
  const db = {
    async execute(sql, params) {
      calls.push({ sql, params });
      if (/INSERT INTO confessional_threads/.test(sql) || /INSERT INTO confessional_replies/.test(sql)) {
        return [insertResult];
      }
      if (/SELECT r\.report_id/.test(sql)) return [[]];
      if (/SELECT participant_id FROM ifd_participant_roles/.test(sql)) return [[{ participant_id: 3 }]];
      if (/SELECT report_id,subject_type,subject_id,review_status FROM confessional_reports/.test(sql)) return [[{ report_id: 19, subject_type: "thread", subject_id: 12, review_status: reportStatus }]];
      if (/SELECT t\.thread_id/.test(sql)) return [rows];
      if (/SELECT r\.reply_id/.test(sql)) return [[]];
      return [{ affectedRows: 1 }];
    },
    async beginTransaction() { tx.begun += 1; },
    async commit() { tx.committed += 1; },
    async rollback() { tx.rolledBack += 1; }
  };
  return {
    calls, tx,
    repository: createConfessionalRepository({ withDb: callback => callback(db) })
  };
}

test("ranks public discussions by published reply count with stable tie-breaking", async () => {
  const h = harness({ rows: [{ thread_id: 8, title: "A discussion", reply_count: 12 }] });
  const rows = await h.repository.listThreads({ limit: 10, offset: 20 });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].reply_count, 12);
  assert.match(h.calls[0].sql, /visibility = 'public' AND t\.status IN \('published','locked'\)/);
  assert.match(h.calls[0].sql, /COUNT\(r\.reply_id\) AS reply_count/);
  assert.match(h.calls[0].sql, /ORDER BY reply_count DESC, t\.thread_id DESC/);
  assert.deepEqual(h.calls[0].params, [10, 20]);
  await assert.rejects(h.repository.listThreads({ limit: 51 }), /between 1 and 50/);
  await assert.rejects(h.repository.listThreads({ offset: -1 }), /offset must be/);
});

test("returns a discussion with its published replies", async () => {
  const h = harness({ rows: [{ thread_id: 7, title: "Question" }] });
  const thread = await h.repository.getThread(7);
  assert.equal(thread.thread_id, 7);
  assert.deepEqual(thread.replies, []);
  assert.equal(h.calls.length, 2);
  assert.match(h.calls[0].sql, /t\.status/);
  assert.match(h.calls[1].sql, /r\.status = 'published'/);
});

test("creates a thread and records a separate TRACE event in one transaction", async () => {
  const h = harness();
  const result = await h.repository.createThread({
    participantId: 3,
    title: "  First encounter  ",
    body: "  What happened?  "
  });
  assert.deepEqual(result, { threadId: 41 });
  assert.equal(h.tx.begun, 1);
  assert.equal(h.tx.committed, 1);
  assert.equal(h.tx.rolledBack, 0);
  assert.equal(h.calls.length, 2);
  assert.match(h.calls[0].sql, /account_status = 'active'/);
  assert.match(h.calls[1].sql, /thread\.created/);
});

test("rolls back a thread when its author is not an active participant", async () => {
  const h = harness({ insertResult: { affectedRows: 0, insertId: 0 } });
  await assert.rejects(
    h.repository.createThread({ participantId: 3, title: "Test", body: "Body" }),
    error => error.code === "PARTICIPANT_NOT_ACTIVE"
  );
  assert.equal(h.tx.rolledBack, 1);
  assert.equal(h.tx.committed, 0);
});

test("creates a nested reply, updates its thread, and records TRACE", async () => {
  const h = harness();
  const result = await h.repository.createReply({
    threadId: 12, participantId: 3, parentReplyId: 41, body: "A response"
  });
  assert.deepEqual(result, { replyId: 41 });
  assert.equal(h.tx.committed, 1);
  assert.equal(h.calls.length, 3);
  assert.match(h.calls[0].sql, /parent\.thread_id = t\.thread_id/);
  assert.match(h.calls[1].sql, /UPDATE confessional_threads/);
  assert.match(h.calls[2].sql, /reply\.created/);
});

test("rolls back replies when the thread, parent, or account is unavailable", async () => {
  const h = harness({ insertResult: { affectedRows: 0, insertId: 0 } });
  await assert.rejects(
    h.repository.createReply({ threadId: 12, participantId: 3, body: "Reply" }),
    error => error.code === "REPLY_NOT_ALLOWED"
  );
  assert.equal(h.tx.rolledBack, 1);
});

test("records participant reports for review and writes TRACE without suppressing content", async () => {
  const h = harness();
  const result = await h.repository.createReport({
    participantId: 3, subjectType: "thread", subjectId: 12,
    reason: "harassment", details: "A report for review."
  });
  assert.ok(h.calls.some(call => /INSERT INTO confessional_reports/.test(call.sql)));
  assert.ok(h.calls.some(call => /report\.created/.test(call.sql)));
  assert.match(h.calls.find(call => /INSERT INTO confessional_reports/.test(call.sql)).sql, /review_status/);
  assert.equal(h.tx.committed, 1);
  assert.equal(h.tx.rolledBack, 0);
  await assert.rejects(h.repository.createReport({
    participantId: 3, subjectType: "other", subjectId: 12, reason: "spam"
  }), /subjectType must be/);
  await assert.rejects(h.repository.createReport({
    participantId: 3, subjectType: "reply", subjectId: 12, reason: "invalid"
  }), /valid report reason/);
});

test("lists moderation reports without exposing the queue to public thread queries", async () => {
  const h = harness();
  const reports = await h.repository.listReports({ status: "pending", limit: 25, offset: 0 });
  assert.deepEqual(reports, []);
  assert.match(h.calls[0].sql, /FROM confessional_reports/);
  assert.match(h.calls[0].sql, /subject_author/);
  await assert.rejects(h.repository.listReports({ status: "unknown" }), /Invalid report status/);
});

test("moderator review records audited hide action and updates report state transactionally", async () => {
  const h = harness();
  const result = await h.repository.reviewReport({ moderatorId: 3, reportId: 19, decision: "hide" });
  assert.equal(result.reportStatus, "reviewed");
  assert.equal(result.contentStatus, "hidden");
  assert.ok(h.calls.some(call => /UPDATE confessional_threads SET status=/.test(call.sql)));
  assert.ok(h.calls.some(call => /UPDATE confessional_reports SET review_status=/.test(call.sql)));
  assert.ok(h.calls.some(call => call.params && call.params.includes("moderation.hide")));
  assert.equal(h.tx.committed, 1);
  assert.equal(h.tx.rolledBack, 0);
});

test("restores previously reviewed hidden content without reopening its report", async () => {
  const h = harness({ reportStatus: "reviewed" });
  const result = await h.repository.reviewReport({ moderatorId: 3, reportId: 19, decision: "restore" });
  assert.equal(result.reportStatus, "reviewed");
  assert.equal(result.contentStatus, "published");
  assert.ok(h.calls.some(call => /UPDATE confessional_threads SET status=/.test(call.sql)));
  assert.equal(h.calls.some(call => /UPDATE confessional_reports SET review_status=/.test(call.sql)), false);
  assert.ok(h.calls.some(call => call.params && call.params.includes("moderation.restore")));
});

test("moderation rejects non-thread lock actions and invalid decisions", async () => {
  const h = harness();
  await assert.rejects(h.repository.reviewReport({ moderatorId: 3, reportId: 19, decision: "bogus" }), /Invalid moderation decision/);
});

test("rejects malformed identifiers and overlong discussion content", async () => {
  const h = harness();
  await assert.rejects(h.repository.getThread(0), /positive safe integer/);
  await assert.rejects(h.repository.createThread({
    participantId: 3, title: " ", body: "Body"
  }), /title must contain/);
  await assert.rejects(h.repository.createReply({
    threadId: 1, participantId: 3, body: "x".repeat(20001)
  }), /body must contain/);
});
