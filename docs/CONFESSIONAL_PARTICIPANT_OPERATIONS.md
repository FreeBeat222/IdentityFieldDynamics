# THE CONFESSIONAL — Participant Operations

This document describes the participant-authentication and contribution layer on
`feat/ifd-backend-encounter-confessional`.

## Runtime configuration

Set these variables in the hosted application environment:

- `CONFESSIONAL_PUBLIC_URL`: canonical public origin, normally
  `https://identityfielddynamics.com`. The Origin check uses this value.
- `CONFESSIONAL_EMAIL_FROM`: verified sender address for participant
  verification mail. `SMTP_FROM` is accepted as a fallback.
- `SMTP_HOST`: optional; defaults to the cPanel local relay `localhost`.
- `SMTP_PORT`: optional; defaults to `25`.

The mail transport currently assumes a local relay and disables SMTP TLS. Do not
point it at an external SMTP provider without changing the transport to match that
provider's authentication and TLS requirements. Registration is disabled when no
sender address is configured. If delivery fails after account creation, the
participant can request another verification email.

Use `NODE_ENV=development` only for local development where HTTPS is
not available. The session cookie is Secure by default outside development/test.

## Database migration

The additive schema is in
`migrations/2026-12-14-001-confessional-core.sql`.
It creates participant, session, verification-token, discussion, reply, TRACE,
and report-queue tables. The application does not execute this migration
automatically.

Before applying it to a target database:

1. Confirm the target database and schema.
2. Take and verify a backup.
3. Review the migration against the actual MySQL version and current schema.
4. Apply it deliberately.
5. Verify each table and index before enabling participant registration.

No production migration has been run as part of this branch work.

## Participant and contribution behavior

- Registration creates a pending account and a 24-hour email-verification token.
- Passwords are salted `scrypt` hashes. Raw passwords are never stored.
- Verification and session tokens are stored as SHA-256 hashes.
- Sessions expire after 14 days; logout revokes the current session.
- New SPARKS, replies, and reports require an active verified participant.
- Thread and reply writes are transactional with their corresponding TRACE events.
- Thread titles are limited to 180 characters; post/reply bodies to 20,000.
- Registration, login, SPARK creation, reply creation, and reporting have basic
  process-local rate limits.
- Reports are recorded for review and never automatically hide or delete content.
  One participant can submit one report per content item.

## Report review

Reports are stored in `confessional_reports` with `review_status='pending'`.
A database operator can inspect the queue with:

```sql
SELECT report_id, reporter_participant_id, subject_type, subject_id,
       reason, details, created_at
FROM confessional_reports
WHERE review_status = 'pending'
ORDER BY created_at ASC;
```

The current branch provides report intake, not a moderator dashboard or automated
content-removal workflow. Review decisions must be made against actual conduct and
the published participation rules; disagreement or unpopular ideas are not, by
themselves, report grounds.

## Operational limitations to close before public launch

- Rate limits are in-memory and reset when the process restarts. They are suitable
  only as a basic single-process guard; a multi-instance deployment needs shared
  rate-limit storage.
- Email delivery depends on the hosting provider's local relay and must be tested
  from the deployed environment.
- The migration has not been applied to production.
- No live database, browser acceptance, or end-to-end email test has been run.
- No moderator dashboard, password-reset workflow, or administrative moderation
  role is included in this implementation.
