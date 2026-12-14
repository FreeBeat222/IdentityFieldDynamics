-- THE ENCOUNTER / THE CONFESSIONAL
-- Core participant, session, discussion, reply, and TRACE schema.
-- Additive, idempotent schema migration. The application applies this file at startup
-- through its configured DB_* connection; CREATE TABLE IF NOT EXISTS preserves existing data.

CREATE TABLE IF NOT EXISTS ifd_participants (
  participant_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(320) NOT NULL,
  email_normalized VARCHAR(320) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(80) NOT NULL,
  account_status ENUM('pending_verification', 'active', 'suspended', 'closed') NOT NULL DEFAULT 'pending_verification',
  email_verified_at DATETIME(3) NULL,
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  PRIMARY KEY (participant_id),
  UNIQUE KEY uq_ifd_participants_email_normalized (email_normalized),
  KEY ix_ifd_participants_status_created (account_status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Moderator privileges are explicit database grants, never self-assigned.
CREATE TABLE IF NOT EXISTS ifd_participant_roles (
  participant_id BIGINT UNSIGNED NOT NULL,
  role ENUM('moderator') NOT NULL,
  granted_by_participant_id BIGINT UNSIGNED NULL,
  granted_at DATETIME(3) NOT NULL,
  PRIMARY KEY (participant_id, role),
  CONSTRAINT fk_ifd_roles_participant
    FOREIGN KEY (participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_ifd_roles_granted_by
    FOREIGN KEY (granted_by_participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ifd_auth_sessions (
  session_token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  participant_id BIGINT UNSIGNED NOT NULL,
  created_at DATETIME(3) NOT NULL,
  expires_at DATETIME(3) NOT NULL,
  last_seen_at DATETIME(3) NULL,
  revoked_at DATETIME(3) NULL,
  PRIMARY KEY (session_token_hash),
  KEY ix_ifd_sessions_participant_expiry (participant_id, expires_at),
  CONSTRAINT fk_ifd_sessions_participant
    FOREIGN KEY (participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ifd_email_tokens (
  token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  participant_id BIGINT UNSIGNED NOT NULL,
  purpose ENUM('verify_email', 'reset_password') NOT NULL,
  created_at DATETIME(3) NOT NULL,
  expires_at DATETIME(3) NOT NULL,
  consumed_at DATETIME(3) NULL,
  PRIMARY KEY (token_hash),
  KEY ix_ifd_email_tokens_participant_purpose (participant_id, purpose, expires_at),
  CONSTRAINT fk_ifd_email_tokens_participant
    FOREIGN KEY (participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS confessional_threads (
  thread_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  author_participant_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(180) NOT NULL,
  body MEDIUMTEXT NOT NULL,
  visibility ENUM('public', 'unlisted') NOT NULL DEFAULT 'public',
  status ENUM('published', 'hidden', 'removed', 'locked') NOT NULL DEFAULT 'published',
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  PRIMARY KEY (thread_id),
  KEY ix_confessional_threads_public_order (visibility, status, thread_id),
  KEY ix_confessional_threads_author (author_participant_id, created_at),
  CONSTRAINT fk_confessional_threads_author
    FOREIGN KEY (author_participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS confessional_replies (
  reply_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  thread_id BIGINT UNSIGNED NOT NULL,
  author_participant_id BIGINT UNSIGNED NOT NULL,
  parent_reply_id BIGINT UNSIGNED NULL,
  body MEDIUMTEXT NOT NULL,
  status ENUM('published', 'hidden', 'removed') NOT NULL DEFAULT 'published',
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  PRIMARY KEY (reply_id),
  UNIQUE KEY uq_confessional_reply_thread (reply_id, thread_id),
  KEY ix_confessional_replies_thread_order (thread_id, status, reply_id),
  KEY ix_confessional_replies_author (author_participant_id, created_at),
  CONSTRAINT fk_confessional_replies_thread
    FOREIGN KEY (thread_id) REFERENCES confessional_threads (thread_id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_confessional_replies_author
    FOREIGN KEY (author_participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_confessional_replies_parent_same_thread
    FOREIGN KEY (parent_reply_id, thread_id)
    REFERENCES confessional_replies (reply_id, thread_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ifd_trace_events (
  trace_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  actor_participant_id BIGINT UNSIGNED NULL,
  subject_type ENUM('participant', 'thread', 'reply', 'session') NOT NULL,
  subject_id BIGINT UNSIGNED NOT NULL,
  action VARCHAR(64) NOT NULL,
  event_metadata JSON NULL,
  created_at DATETIME(3) NOT NULL,
  PRIMARY KEY (trace_id),
  KEY ix_ifd_trace_subject (subject_type, subject_id, trace_id),
  KEY ix_ifd_trace_actor (actor_participant_id, trace_id),
  CONSTRAINT fk_ifd_trace_actor
    FOREIGN KEY (actor_participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

 
-- Reports create a review queue; a report never automatically suppresses speech.
CREATE TABLE IF NOT EXISTS confessional_reports (
  report_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  reporter_participant_id BIGINT UNSIGNED NOT NULL,
  subject_type ENUM('thread', 'reply') NOT NULL,
  subject_id BIGINT UNSIGNED NOT NULL,
  reason ENUM('spam', 'threat', 'harassment', 'privacy', 'other') NOT NULL,
  details VARCHAR(2000) NULL,
  review_status ENUM('pending', 'reviewed', 'dismissed') NOT NULL DEFAULT 'pending',
  created_at DATETIME(3) NOT NULL,
  reviewed_at DATETIME(3) NULL,
  PRIMARY KEY (report_id),
  UNIQUE KEY uq_confessional_report_once (reporter_participant_id, subject_type, subject_id),
  KEY ix_confessional_reports_review (review_status, created_at),
  KEY ix_confessional_reports_subject (subject_type, subject_id),
  CONSTRAINT fk_confessional_reports_reporter
    FOREIGN KEY (reporter_participant_id) REFERENCES ifd_participants (participant_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
