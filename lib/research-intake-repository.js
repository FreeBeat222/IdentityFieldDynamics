const MAX_LIMIT = 100;
const MAX_EXPORT_ROWS = 10000;

function boundedInteger(value, fallback, minimum, maximum, label) {
  if (value === undefined || value === null || value === "") return fallback;
  if (!/^\d+$/.test(String(value))) throw new TypeError(label + " must be an integer.");
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < minimum || parsed > maximum) {
    throw new TypeError(label + " must be between " + minimum + " and " + maximum + ".");
  }
  return parsed;
}

function normalizeSearch(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string" || value.length > 200) {
    throw new TypeError("Search text must be 200 characters or fewer.");
  }
  return value.trim();
}

function parseJson(value, fallback) {
  if (value === null || value === undefined || value === "") return fallback;
  if (typeof value === "object") return value;
  try { return JSON.parse(value); } catch (_) { return fallback; }
}

function createResearchIntakeRepository({ withDb }) {
  if (typeof withDb !== "function") throw new TypeError("withDb dependency is required.");

  function filters(search) {
    if (!search) return { sql: "", params: [] };
    const pattern = "%" + search.replace(/[\\%_]/g, "\\$&") + "%";
    return {
      sql: " WHERE intake_id LIKE ? OR encounter_type LIKE ? OR summary LIKE ? OR observable LIKE ? OR interpretation LIKE ? OR research_question LIKE ? OR name LIKE ? OR email LIKE ?",
      params: Array(8).fill(pattern)
    };
  }

  function normalizeRow(row) {
    return {
      ...row,
      participants: parseJson(row.participants, []),
      raw_payload: parseJson(row.raw_payload, null)
    };
  }

  return {
    async list({ search = "", limit: rawLimit, offset: rawOffset } = {}) {
      const term = normalizeSearch(search);
      const limit = boundedInteger(rawLimit, 25, 1, MAX_LIMIT, "limit");
      const offset = boundedInteger(rawOffset, 0, 0, 1000000, "offset");
      const where = filters(term);
      return withDb(async db => {
        const [[count]] = await db.execute(
          "SELECT COUNT(*) AS total FROM research_intake" + where.sql,
          where.params
        );
        const [rows] = await db.execute(
          "SELECT intake_id,created_at,updated_at,encounter_type,participants,participant_detail,summary,observable,sequence_text,first_observed,persistence,repeatable,evidence,independent_trace,interpretation,research_question,name,email,consent,notes,status,email_status FROM research_intake" +
            where.sql + " ORDER BY created_at DESC, intake_id DESC LIMIT ? OFFSET ?",
          [...where.params, limit, offset]
        );
        return { records: rows.map(normalizeRow), total: Number(count.total), limit, offset };
      });
    },

    async get(intakeId) {
      if (typeof intakeId !== "string" || !/^IFD-RI-[A-Za-z0-9-]{8,60}$/.test(intakeId)) {
        throw new TypeError("A valid Research Intake ID is required.");
      }
      return withDb(async db => {
        const [rows] = await db.execute(
          "SELECT intake_id,created_at,updated_at,encounter_type,participants,participant_detail,summary,observable,sequence_text,first_observed,persistence,repeatable,evidence,independent_trace,interpretation,research_question,name,email,consent,notes,status,email_status,raw_payload FROM research_intake WHERE intake_id=? LIMIT 1",
          [intakeId]
        );
        return rows.length ? normalizeRow(rows[0]) : null;
      });
    },

    async summary() {
      return withDb(async db => {
        const [[totals]] = await db.execute(
          "SELECT COUNT(*) AS total, SUM(status='complete') AS complete, SUM(status='persisted') AS persisted, SUM(email_status='failed') AS email_failed, MIN(created_at) AS earliest, MAX(created_at) AS latest FROM research_intake"
        );
        const [types] = await db.execute(
          "SELECT encounter_type AS label, COUNT(*) AS count FROM research_intake GROUP BY encounter_type ORDER BY count DESC, label ASC LIMIT 30"
        );
        const [persistence] = await db.execute(
          "SELECT COALESCE(NULLIF(persistence,''),'Not supplied') AS label, COUNT(*) AS count FROM research_intake GROUP BY persistence ORDER BY count DESC LIMIT 20"
        );
        const [repeatability] = await db.execute(
          "SELECT COALESCE(NULLIF(repeatable,''),'Not supplied') AS label, COUNT(*) AS count FROM research_intake GROUP BY repeatable ORDER BY count DESC LIMIT 20"
        );
        return {
          total: Number(totals.total || 0),
          complete: Number(totals.complete || 0),
          persisted: Number(totals.persisted || 0),
          email_failed: Number(totals.email_failed || 0),
          earliest: totals.earliest,
          latest: totals.latest,
          encounter_types: types.map(row => ({ label: row.label, count: Number(row.count) })),
          persistence: persistence.map(row => ({ label: row.label, count: Number(row.count) })),
          repeatability: repeatability.map(row => ({ label: row.label, count: Number(row.count) }))
        };
      });
    },

    async exportAll({ search = "" } = {}) {
      const term = normalizeSearch(search);
      const where = filters(term);
      return withDb(async db => {
        const [[count]] = await db.execute("SELECT COUNT(*) AS total FROM research_intake" + where.sql, where.params);
        const total = Number(count.total || 0);
        if (total > MAX_EXPORT_ROWS) {
          const error = new Error("The export exceeds the 10,000-record safety limit. Add a search term to export a smaller subset.");
          error.code = "EXPORT_LIMIT";
          throw error;
        }
        const [rows] = await db.execute(
          "SELECT intake_id,created_at,updated_at,encounter_type,participants,participant_detail,summary,observable,sequence_text,first_observed,persistence,repeatable,evidence,independent_trace,interpretation,research_question,name,email,consent,notes,status,email_status,email_error,raw_payload FROM research_intake" + where.sql + " ORDER BY created_at ASC, intake_id ASC",
          where.params
        );
        return rows.map(normalizeRow);
      });
    }
  };
}

module.exports = { createResearchIntakeRepository, MAX_EXPORT_ROWS };
