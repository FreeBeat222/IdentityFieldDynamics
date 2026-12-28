const test = require("node:test");
const assert = require("node:assert/strict");
const { createResearchIntakeRepository, MAX_EXPORT_ROWS } = require("../lib/research-intake-repository");

function harness({ rows = [], total = rows.length } = {}) {
  const calls = [];
  const db = {
    async execute(sql, params = []) {
      calls.push({ sql, params });
      if (/SELECT COUNT\(\*\) AS total FROM research_intake/.test(sql)) return [[{ total }]];
      if (/SELECT COUNT\(\*\) AS total, SUM\(status/.test(sql)) return [[{ total: 0, complete: 0, persisted: 0, email_failed: 0, earliest: null, latest: null }]];
      if (/SELECT .* FROM research_intake WHERE intake_id=/.test(sql)) return [rows.slice(0, 1)];
      if (/GROUP BY encounter_type/.test(sql)) return [[{ label: "Observed event", count: 2 }]];
      if (/GROUP BY persistence/.test(sql)) return [[{ label: "Persisted", count: 2 }]];
      if (/GROUP BY repeatable/.test(sql)) return [[{ label: "Possibly", count: 1 }]];
      if (/ORDER BY created_at ASC/.test(sql)) return [rows];
      return [rows];
    }
  };
  return { calls, repository: createResearchIntakeRepository({ withDb: callback => callback(db) }) };
}

const sample = {
  intake_id: "IFD-RI-2026-1798481995901-i3e1yt",
  created_at: "2026-12-28 11:19:00",
  encounter_type: "Observed event",
  participants: '["AI","electrical system"]',
  summary: "A short summary",
  observable: "A directly observed phenomenon",
  interpretation: "The submitter's interpretation",
  research_question: "What should be investigated?",
  raw_payload: '{"summary":"A short summary"}'
};

test("lists Research Intake records with bounded pagination and parsed participant data", async () => {
  const h = harness({ rows: [sample], total: 1 });
  const result = await h.repository.list({ limit: 25, offset: 0 });
  assert.equal(result.total, 1);
  assert.deepEqual(result.records[0].participants, ["AI", "electrical system"]);
  assert.equal(result.records[0].intake_id, sample.intake_id);
  assert.match(h.calls[1].sql, /ORDER BY created_at DESC/);
  assert.deepEqual(h.calls[1].params, [25, 0]);
});

test("search uses parameterized SQL and escapes wildcard characters", async () => {
  const h = harness({ rows: [], total: 0 });
  await h.repository.list({ search: "%_probe", limit: 10, offset: 0 });
  assert.match(h.calls[0].sql, /intake_id LIKE \?/);
  assert.equal(h.calls[0].params[0], "%\\%\\_probe%");
  assert.equal(h.calls[1].params.length, 10);
});

test("retrieves one complete record including original submitted payload", async () => {
  const h = harness({ rows: [sample] });
  const record = await h.repository.get(sample.intake_id);
  assert.equal(record.interpretation, sample.interpretation);
  assert.deepEqual(record.raw_payload, { summary: "A short summary" });
  assert.match(h.calls[0].sql, /WHERE intake_id=\?/);
  assert.deepEqual(h.calls[0].params, [sample.intake_id]);
});

test("rejects malformed record identifiers and invalid pagination", async () => {
  const h = harness();
  await assert.rejects(() => h.repository.get("../other"), /valid Research Intake ID/);
  await assert.rejects(() => h.repository.list({ limit: 1000 }), /between 1 and 100/);
  await assert.rejects(() => h.repository.list({ search: "x".repeat(201) }), /200 characters/);
});

test("returns descriptive aggregate counts without merging observations and interpretations", async () => {
  const h = harness();
  const result = await h.repository.summary();
  assert.equal(result.total, 0);
  assert.deepEqual(result.encounter_types, [{ label: "Observed event", count: 2 }]);
  assert.deepEqual(result.persistence, [{ label: "Persisted", count: 2 }]);
  assert.deepEqual(result.repeatability, [{ label: "Possibly", count: 1 }]);
});

test("exports complete records and enforces the export safety ceiling", async () => {
  const h = harness({ rows: [sample], total: 1 });
  const records = await h.repository.exportAll();
  assert.equal(records.length, 1);
  assert.deepEqual(records[0].raw_payload, { summary: "A short summary" });
  const tooMany = harness({ rows: [], total: MAX_EXPORT_ROWS + 1 });
  await assert.rejects(
    () => tooMany.repository.exportAll(),
    error => error.code === "EXPORT_LIMIT"
  );
});

test("supports filtered backup exports through parameterized search", async () => {
  const h = harness({ rows: [sample], total: 1 });
  const records = await h.repository.exportAll({ search: "IFD-RI-2026" });
  assert.equal(records.length, 1);
  assert.equal(h.calls[0].params.length, 8);
  assert.equal(h.calls[1].params.length, 8);
  assert.match(h.calls[1].sql, /WHERE intake_id LIKE/);
});
