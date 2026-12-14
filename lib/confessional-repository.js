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
          `SELECT t.thread_id, t.title, t.body, t.created_at, t.updated_at,
                  p.participant_id AS author_id, p.display_name AS author_name,
                  COUNT(r.reply_id) AS reply_count
           FROM confessional_threads t
           INNER JOIN ifd_participants p ON p.participant_id = t.author_participant_id
           LEFT JOIN confessional_replies r
             ON r.thread_id = t.thread_id AND r.status = 'published'
           WHERE t.visibility = 'public' AND t.status = 'published'
           GROUP BY t.thread_id, t.title, t.body, t.created_at, t.updated_at,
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
          `SELECT t.thread_id, t.title, t.body, t.created_at, t.updated_at,
                  p.participant_id AS author_id, p.display_name AS author_name
           FROM confessional_threads t
           INNER JOIN ifd_participants p ON p.participant_id = t.author_participant_id
           WHERE t.thread_id = ? AND t.visibility = 'public' AND t.status = 'published'`,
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
