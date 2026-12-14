# THE CONFESSIONAL — Participant Operations

This document describes the participant-authentication and contribution layer on
`feat/ifd-backend-encounter-confessional`.

## Runtime configuration

Select the email transport that matches the actual GoDaddy hosting product:

- For **GoDaddy Node.js Hosting**, set `EMAIL_TRANSPORT=godaddy-gateway`.
  The application posts transactional email for participant verification and
  research-intake notifications to the platform-local gateway at
  `http://127.0.0.1:2525/api/email/send`. SMTP host, port, username, and
  password are not required. `GODADDY_EMAIL_GATEWAY=true` is an equivalent
  switch; `GODADDY_EMAIL_GATEWAY_URL` can override the endpoint when needed.
  The sender address is optional because the gateway supplies a default, but a
  domain-matched sender is recommended for delivery reliability.
- For **traditional GoDaddy Web Hosting (cPanel)**, leave the gateway switch
  unset and use the SMTP settings below.

Set these variables in the hosted application environment:

- `CONFESSIONAL_DB_NAME`: dedicated Confessional database name (the isolated test database is `ifd_test`).
- `CONFESSIONAL_DB_USER`: dedicated database user with access only to that database.
- `CONFESSIONAL_DB_PASSWORD`: that user's password. Store it only in the hosting environment.
- `CONFESSIONAL_DB_HOST`: required; use the exact database hostname supplied by cPanel for the separate Confessional database. It must not inherit the GoDaddy-managed `DB_HOST`.
- `CONFESSIONAL_DB_PORT`: optional; defaults to MySQL port `3306`.
- `CONFESSIONAL_DB_CONNECTION_LIMIT`: optional; defaults to 5.
- Keep the existing `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` unchanged. They continue to serve existing IFD/research-intake storage.

- `CONFESSIONAL_PUBLIC_URL`: canonical public origin, normally
  `https://identityfielddynamics.com`. The Origin check uses this value.
- `CONFESSIONAL_EMAIL_FROM`: verified sender address for participant
  verification mail. `SMTP_FROM` is accepted as a fallback.
- `SMTP_HOST`: optional; defaults to the GoDaddy cPanel local relay
  `localhost`.
- `SMTP_PORT`: optional; defaults to `25`.
- `SMTP_USER` and `SMTP_PASS`: optional SMTP credentials; set both or
  neither. `SMTP_PASSWORD` is also accepted as a password-variable alias.
- `SMTP_SECURE`: set to `true` for implicit TLS (normally port `465`).
  It defaults to true when the port is 465.
- `SMTP_REQUIRE_TLS`: set to `true` to require STARTTLS (normally port `587`).
- `SMTP_IGNORE_TLS`: defaults to `true` for the local cPanel relay on port 25;
  set explicitly for other relays only when their provider requires TLS disabled.

The default SMTP configuration matches GoDaddy Web Hosting (cPanel)'s documented
form-mail relay: `localhost:25`, no SMTP authentication, and TLS disabled.
For a mailbox-authenticated cPanel connection, configure the exact outgoing host,
port, username, and password supplied by cPanel; use port 465 with
`SMTP_SECURE=true`, or port 587 with `SMTP_REQUIRE_TLS=true`. Credentials belong
only in the hosted environment, never in source control.

For the cPanel SMTP relay, GoDaddy requires the sender address to be an address
on a domain whose DNS you manage, and its relay documentation specifies the SPF
include `include:secureserver.net`. Merge that value into the domain's existing
SPF record rather than creating a second SPF record. Verify sender and SPF/DNS
configuration before enabling public registration.

Registration is disabled when no sender address is configured. If delivery fails
after account creation, the participant can request another verification email.

Use `NODE_ENV=development` only for local development where HTTPS is
not available. The session cookie is Secure by default outside development/test.

## Database migration

For GoDaddy Node.js Hosting, treat preview and published app variants as
sharing the same managed database. Preview is therefore not a disposable
database environment: do not run the schema migration from preview, and do not
use preview for uncontrolled registration or contribution tests. Apply the
migration once to the intended database after a verified backup, then use
clearly identified test accounts and remove test records deliberately.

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

The moderator interface is at `/confessional/moderation`. It is protected by
participant authentication and an explicit `ifd_participant_roles` grant. A
participant cannot assign this role to themselves.

To grant moderator access after the migration is applied, first identify the
intended, already-verified participant account:

```sql
SELECT participant_id, email, display_name, account_status
FROM ifd_participants
WHERE email_normalized = LOWER(TRIM('moderator@example.com'));
```

After verifying the account identity and status, grant the role using its exact ID:

```sql
INSERT INTO ifd_participant_roles
  (participant_id, role, granted_by_participant_id, granted_at)
VALUES
  (123, 'moderator', NULL, NOW(3));
```

Replace the example email and ID with the verified account values. Keep moderator
grants limited to trusted operators. Remove a grant with:

```sql
DELETE FROM ifd_participant_roles
WHERE participant_id = 123 AND role = 'moderator';
```

The queue supports marking a report reviewed, dismissing it, hiding published
content, restoring hidden content, and locking or unlocking a discussion. Locking
leaves a discussion visible but prevents new replies. Every moderation decision
is written to TRACE with the moderator identity and report reference.

Review decisions must be made against actual conduct and the published
participation rules; disagreement or unpopular ideas are not, by themselves,
report grounds. A report is an allegation for review, not proof of a violation.

## Operational limitations to close before public launch

- Rate limits are in-memory and reset when the process restarts. They are suitable
  only as a basic single-process guard; a multi-instance deployment needs shared
  rate-limit storage.
- Email transport supports the cPanel SMTP relay, authenticated SMTP, and the
  GoDaddy Node.js Hosting local email gateway. Actual hosted delivery and inbox
  placement remain untested.
- The migration has not been applied to production.
- No live database, browser acceptance, or end-to-end email test has been run.
- A moderator dashboard and moderator role are included; password-reset
  workflow and a separate administrative moderation role are not included.
