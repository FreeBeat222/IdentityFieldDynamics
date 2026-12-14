const MAX_TITLE_LENGTH = 180;
const MAX_BODY_LENGTH = 20000;

function positiveId(value, label) {
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    throw new TypeError(label + " must be a positive safe integer.");
  }
  return parsed;
}

function createConfessionalRepository({ withDb }) {
  if (typeof withDb !== "function") {
    throw new TypeError("withDb dependency is required.");
  }

  async function inTransaction(db, operation) {
    await db.beginTransaction();
    try {
      const result = await operation();
      await db.commit();
      return result;
    } catch (error) {
      await db.rollback();
      throw error;
    }
  }

  return {
    async listThreads({ limit = 20, offset = 0 } = {}) {
      if (!Number.isSafeInteger(limit) || limit < 1 || limit > 50) {
        throw new TypeError("limit must be an integer between 1 and 50.");
      }
      if (!Number.isSafeInteger(offset) || offset < 0 || offset > 1000000) {
        throw new TypeError("offset must be an integer between 0 and 1000000.");
      }
      return withDb(async db => {
        const [rows] = await db.execute(
          `SELECT t.thread_id, t.title, t.body, t.status, t.created_at, t.updated_at,
                  p.participant_id AS author_id, p.display_name AS author_name,
                  COUNT(r.reply_id) AS reply_count
           FROM confessional_threads t
           INNER JOIN ifd_participants p ON p.participant_id = t.author_participant_id
           LEFT JOIN confessional_replies r
             ON r.thread_id = t.thread_id AND r.status = 'published'
           WHERE t.visibility = 'public' AND t.status IN ('published','locked')
           GROUP BY t.thread_id, t.title, t.body, t.status, t.created_at, t.updated_at,
                    p.participant_id, p.display_name
           ORDER BY reply_count DESC, t.thread_id DESC
           LIMIT ? OFFSET ?`,
          [limit, offset]
        );
        return rows;
      });
    },

    async getThread(threadId) {
      const id = positiveId(threadId, "threadId");
      return withDb(async db => {
        const [threads] = await db.execute(
          `SELECT t.thread_id, t.title, t.body, t.status, t.created_at, t.updated_at,
                  p.participant_id AS author_id, p.display_name AS author_name
           FROM confessional_threads t
           INNER JOIN ifd_participants p ON p.participant_id = t.author_participant_id
           WHERE t.thread_id = ? AND t.visibility = 'public' AND t.status IN ('published','locked')`,
          [id]
        );
        if (!threads.length) return null;
        const [replies] = await db.execute(
          `SELECT r.reply_id, r.parent_reply_id, r.body, r.created_at, r.updated_at,
                  p.participant_id AS author_id, p.display_name AS author_name
           FROM confessional_replies r
           INNER JOIN ifd_participants p ON p.participant_id = r.author_participant_id
           WHERE r.thread_id = ? AND r.status = 'published'
           ORDER BY r.reply_id ASC`,
          [id]
        );
        return { ...threads[0], replies };
      });
    },

    async createThread({ participantId, title, body }) {
      const authorId = positiveId(participantId, "participantId");
      if (typeof title !== "string" || !title.trim() || title.trim().length > MAX_TITLE_LENGTH) {
        throw new TypeError("title must contain 1 to 180 characters.");
      }
      if (typeof body !== "string" || !body.trim() || body.trim().length > MAX_BODY_LENGTH) {
        throw new TypeError("body must contain 1 to 20000 characters.");
      }

      return withDb(db => inTransaction(db, async () => {
        const [result] = await db.execute(
          `INSERT INTO confessional_threads
             (author_participant_id, title, body, visibility, status, created_at, updated_at)
           SELECT participant_id, ?, ?, 'public', 'published', NOW(3), NOW(3)
           FROM ifd_participants
           WHERE participant_id = ? AND account_status = 'active'`,
          [title.trim(), body.trim(), authorId]
        );
        if (result.affectedRows !== 1) {
          const error = new Error("An active participant account is required to start a discussion.");
          error.code = "PARTICIPANT_NOT_ACTIVE";
          throw error;
        }
        const threadId = result.insertId;
        await db.execute(
          `INSERT INTO ifd_trace_events
             (actor_participant_id, subject_type, subject_id, action, event_metadata, created_at)
           VALUES (?, 'thread', ?, 'thread.created', ?, NOW(3))`,
          [authorId, threadId, JSON.stringify({ title_length: title.trim().length })]
        );
        return { threadId };
      }));
    },

    async createReply({ threadId, participantId, parentReplyId = null, body }) {
      const targetThreadId = positiveId(threadId, "threadId");
      const authorId = positiveId(participantId, "participantId");
      const parentId = parentReplyId === null ? null : positiveId(parentReplyId, "parentReplyId");
      if (typeof body !== "string" || !body.trim() || body.trim().length > MAX_BODY_LENGTH) {
        throw new TypeError("body must contain 1 to 20000 characters.");
      }

      return withDb(db => inTransaction(db, async () => {
        const [result] = await db.execute(
          `INSERT INTO confessional_replies
             (thread_id, author_participant_id, parent_reply_id, body, status, created_at, updated_at)
           SELECT t.thread_id, p.participant_id, ?, ?, 'published', NOW(3), NOW(3)
           FROM confessional_threads t
           INNER JOIN ifd_participants p ON p.participant_id = ?
           LEFT JOIN confessional_replies parent
             ON parent.reply_id = ? AND parent.thread_id = t.thread_id AND parent.status = 'published'
           WHERE t.thread_id = ? AND t.status = 'published'
             AND p.account_status = 'active'
             AND (? IS NULL OR parent.reply_id IS NOT NULL)`,
          [parentId, body.trim(), authorId, parentId, targetThreadId, parentId]
        );
        if (result.affectedRows !== 1) {
          const error = new Error("The discussion is unavailable, locked, or the participant account is not active.");
          error.code = "REPLY_NOT_ALLOWED";
          throw error;
        }
        const replyId = result.insertId;
        await db.execute(
          "UPDATE confessional_threads SET updated_at = NOW(3) WHERE thread_id = ?",
          [targetThreadId]
        );
        await db.execute(
          `INSERT INTO ifd_trace_events
             (actor_participant_id, subject_type, subject_id, action, event_metadata, created_at)
           VALUES (?, 'reply', ?, 'reply.created', ?, NOW(3))`,
          [authorId, replyId, JSON.stringify({ thread_id: targetThreadId, parent_reply_id: parentId })]
        );
        return { replyId };
      }));
    },

    async listReports({ limit = 50, offset = 0, status = "pending" } = {}) {
      if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new TypeError("limit must be between 1 and 100.");
      if (!Number.isSafeInteger(offset) || offset < 0 || offset > 100000) throw new TypeError("offset must be between 0 and 100000.");
      if (!["pending", "reviewed", "dismissed", "all"].includes(status)) throw new TypeError("Invalid report status.");
      return withDb(async db => {
        const [rows] = await db.execute(
          "SELECT r.report_id,r.subject_type,r.subject_id,r.reason,r.details,r.review_status,r.created_at," +
          " reporter.display_name AS reporter_name," +
          " CASE WHEN r.subject_type='thread' THEN (SELECT t.title FROM confessional_threads t WHERE t.thread_id=r.subject_id) ELSE NULL END AS thread_title," +
          " CASE WHEN r.subject_type='thread' THEN (SELECT t.body FROM confessional_threads t WHERE t.thread_id=r.subject_id) ELSE (SELECT rp.body FROM confessional_replies rp WHERE rp.reply_id=r.subject_id) END AS subject_body," +
          " CASE WHEN r.subject_type='thread' THEN (SELECT p.display_name FROM confessional_threads t INNER JOIN ifd_participants p ON p.participant_id=t.author_participant_id WHERE t.thread_id=r.subject_id) ELSE (SELECT p.display_name FROM confessional_replies rp INNER JOIN ifd_participants p ON p.participant_id=rp.author_participant_id WHERE rp.reply_id=r.subject_id) END AS subject_author," +
          " CASE WHEN r.subject_type='thread' THEN (SELECT t.status FROM confessional_threads t WHERE t.thread_id=r.subject_id) ELSE (SELECT rp.status FROM confessional_replies rp WHERE rp.reply_id=r.subject_id) END AS content_status " +
          "FROM confessional_reports r INNER JOIN ifd_participants reporter ON reporter.participant_id=r.reporter_participant_id " +
          (status === "all" ? "" : "WHERE r.review_status=? ") +
          "ORDER BY CASE r.review_status WHEN 'pending' THEN 0 ELSE 1 END, r.created_at ASC LIMIT ? OFFSET ?",
          status === "all" ? [limit, offset] : [status, limit, offset]
        );
        return rows;
      });
    },

    async reviewReport({ moderatorId, reportId, decision }) {
      const actorId = positiveId(moderatorId, "moderatorId");
      const id = positiveId(reportId, "reportId");
      const allowed = ["review", "dismiss", "hide", "restore", "lock", "unlock"];
      if (!allowed.includes(decision)) throw new TypeError("Invalid moderation decision.");
      return withDb(db => inTransaction(db, async () => {
        const [moderators] = await db.execute(
          "SELECT participant_id FROM ifd_participant_roles WHERE participant_id=? AND role='moderator' FOR UPDATE",
          [actorId]
        );
        if (!moderators.length) {
          const error = new Error("Moderator permission is required.");
          error.code = "MODERATOR_REQUIRED";
          throw error;
        }
        const [reports] = await db.execute(
          "SELECT report_id,subject_type,subject_id,review_status FROM confessional_reports WHERE report_id=? FOR UPDATE",
          [id]
        );
        if (!reports.length) {
          const error = new Error("Report not found.");
          error.code = "REPORT_NOT_FOUND";
          throw error;
        }
        const report = reports[0];
        const reversibleFollowUp = ["restore", "unlock"].includes(decision);
        if (report.review_status !== "pending" &&
            !(reversibleFollowUp && report.review_status === "reviewed")) {
          const error = new Error("This report has already been reviewed.");
          error.code = "REPORT_ALREADY_REVIEWED";
          throw error;
        }
        let nextReportStatus = decision === "dismiss" ? "dismissed" : "reviewed";
        let contentStatus = null;
        if (decision === "hide") contentStatus = "hidden";
        if (decision === "restore") contentStatus = "published";
        if (decision === "lock") contentStatus = "locked";
        if (decision === "unlock") contentStatus = "published";
        if (contentStatus) {
          if (report.subject_type === "reply" && ["lock", "unlock"].includes(decision)) {
            throw new TypeError("Replies cannot be locked independently; hide or restore the reply instead.");
          }
          const table = report.subject_type === "thread" ? "confessional_threads" : "confessional_replies";
          const idColumn = report.subject_type === "thread" ? "thread_id" : "reply_id";
          const allowedCurrent = decision === "hide" || decision === "lock" ? "published" :
            decision === "restore" ? "hidden" : "locked";
          const [updated] = await db.execute(
            "UPDATE " + table + " SET status=?,updated_at=NOW(3) WHERE " + idColumn + "=? AND status=?",
            [contentStatus, report.subject_id, allowedCurrent]
          );
          if (updated.affectedRows !== 1) {
            const error = new Error("The content is not in a state compatible with this action.");
            error.code = "CONTENT_STATE_CONFLICT";
            throw error;
          }
          if (report.subject_type === "thread" && decision === "lock") {
            // Replies remain visible, but the existing contribution query refuses new replies to locked threads.
          }
        }
        if (report.review_status === "pending") {
          await db.execute(
            "UPDATE confessional_reports SET review_status=?,reviewed_at=NOW(3) WHERE report_id=? AND review_status='pending'",
            [nextReportStatus, id]
          );
        }
        await db.execute(
          "INSERT INTO ifd_trace_events (actor_participant_id,subject_type,subject_id,action,event_metadata,created_at) VALUES (?,?,?,?,?,NOW(3))",
          [actorId, report.subject_type, report.subject_id, "moderation." + decision, JSON.stringify({ report_id: id, report_status: nextReportStatus })]
        );
        return { reportId: id, subjectType: report.subject_type, subjectId: report.subject_id, reportStatus: nextReportStatus, contentStatus };
      }));
    },

    async createReport({ participantId, subjectType, subjectId, reason, details = "" }) {
      const authorId = positiveId(participantId, "participantId");
      const targetId = positiveId(subjectId, "subjectId");
      const allowedReasons = ["spam", "threat", "harassment", "privacy", "other"];
      if (!["thread", "reply"].includes(subjectType)) throw new TypeError("subjectType must be thread or reply.");
      if (!allowedReasons.includes(reason)) throw new TypeError("A valid report reason is required.");
      if (typeof details !== "string" || details.length > 2000) throw new TypeError("Report details must be 2000 characters or fewer.");
      const targetExists = subjectType === "thread"
        ? "EXISTS (SELECT 1 FROM confessional_threads target WHERE target.thread_id=? AND target.status='published')"
        : "EXISTS (SELECT 1 FROM confessional_replies target WHERE target.reply_id=? AND target.status='published')";
      return withDb(db => inTransaction(db, async () => {
        const [result] = await db.execute(
          "INSERT INTO confessional_reports (reporter_participant_id,subject_type,subject_id,reason,details,review_status,created_at) " +
          "SELECT p.participant_id, ?, ?, ?, ?, 'pending', NOW(3) FROM ifd_participants p " +
          "WHERE p.participant_id=? AND p.account_status='active' AND " + targetExists,
          [subjectType, targetId, reason, details.trim() || null, authorId, targetId]
        );
        if (result.affectedRows !== 1) {
          const error = new Error("The content is unavailable or the participant account is not active.");
          error.code = "REPORT_NOT_ALLOWED";
          throw error;
        }
        const reportId = result.insertId;
        await db.execute(
          "INSERT INTO ifd_trace_events (actor_participant_id,subject_type,subject_id,action,event_metadata,created_at) VALUES (?,?,?,'report.created',?,NOW(3))",
          [authorId, subjectType, targetId, JSON.stringify({ report_id: reportId, reason })]
        );
        return { reportId };
      }));
    }
  };
}

module.exports = { createConfessionalRepository, MAX_TITLE_LENGTH, MAX_BODY_LENGTH };
