# IFD Unified Node.js Application — Deployment Plan

**Status:** Prepared on the feature branch; not deployed.  
**Target:** Extend the existing GoDaddy Node.js application that currently serves `identityfielddynamics.com`.  
**Architecture:** One Node.js application, one Express server, existing IFD website plus THE CONFESSIONAL.

## 1. Verified application fit

- The existing application entry point is `server.js`.
- The package start command is `node server.js`.
- The participant layer is integrated into that same Express application; it does not require a second Node.js app or a separate domain.
- Existing public-site files and routes remain in the application. The feature branch adds the participant pages, API routes, database access layer, migration, tests, and operational documentation.
- The branch retains the existing database environment-variable names: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`. The connection pool defaults to 10 connections and can be changed with `DB_CONNECTION_LIMIT`.

## 2. Hosted application configuration

Preserve the existing database settings already used by the live website. They continue to serve the existing IFD/research-intake data. THE CONFESSIONAL now uses a separate connection pool and dedicated `CONFESSIONAL_DB_*` settings; do not repoint the existing `DB_*` variables at the new database. Do not copy credentials into source control or chat.

Set or verify:

| Variable | Value / purpose |
|---|---|
| `NODE_ENV` | `production` |
| `CONFESSIONAL_PUBLIC_URL` | `https://identityfielddynamics.com` |
| `EMAIL_TRANSPORT` | `godaddy-gateway` |
| `GODADDY_EMAIL_GATEWAY_URL` | Optional; default is `http://127.0.0.1:2525/api/email/send` |
| `CONFESSIONAL_EMAIL_FROM` | Optional in gateway mode; recommended verified, domain-matched sender |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Retain the current live application's working database values for existing IFD/research-intake storage |
| `DB_CONNECTION_LIMIT` | Optional; defaults to `10` |
| `CONFESSIONAL_DB_NAME` | `ifd_test` for isolated testing; use a separately provisioned Confessional database for production |
| `CONFESSIONAL_DB_USER` | Dedicated database user with privileges only on the Confessional database |
| `CONFESSIONAL_DB_PASSWORD` | Password for that dedicated user; configure only in the hosting environment |
| `CONFESSIONAL_DB_HOST` | Required; exact hostname supplied for the separate cPanel database. Never reuse the GoDaddy-managed `DB_HOST`. |
| `CONFESSIONAL_DB_PORT` | Optional; defaults to MySQL port `3306`. |
| `CONFESSIONAL_DB_CONNECTION_LIMIT` | Optional; defaults to `5` |

The GoDaddy gateway mode does not require SMTP host or mailbox credentials. If the gateway is unavailable and SMTP is selected instead, configure the provider's exact host, port, TLS mode, and credentials; do not guess them.

Use a Node.js runtime supported by the hosting plan and the locked dependencies. The CI environment currently tests with Node.js 22.

## 3. Database change procedure

The participant schema is an additive migration:

`migrations/2026-12-14-001-confessional-core.sql`

The application does **not** apply this migration automatically.

Before production application:

1. Identify the exact database and MySQL-compatible server version used by the live app.
2. Take a database backup and verify that it can be restored.
3. Review the migration against that server version and the existing schema.
4. Apply the migration once, deliberately, to the intended database.
5. Verify all eight new tables and their indexes/foreign keys.
6. Only then enable public registration.

Do not use the GoDaddy preview application as though it had an isolated database. The current operations guidance treats preview and published app variants as sharing the managed database. Do not run the production migration or uncontrolled participant tests from preview.

## 4. Post-deployment acceptance sequence

Run controlled checks using a designated test participant:

1. Confirm the existing homepage and representative IFD routes still render.
2. Confirm `/confessional` serves the participant interface.
3. Confirm the public thread-list API responds without exposing participant data.
4. Register a test account and receive its verification email.
5. Verify the email and sign in.
6. Publish a test SPARK and add a reply.
7. Confirm both contribution records and their TRACE events persist.
8. Submit a report and verify that the moderator-only queue and decisions work.
9. Confirm logout revokes the session.
10. Remove or clearly mark test content before opening participation publicly.

Actual hosted email delivery, browser acceptance, and production database behavior have not yet been tested.

## 5. Operational limits

- The current rate limiter is process-local. It is suitable only for a single-process deployment; multiple application instances require shared rate-limit storage.
- Password reset is not implemented, although the token schema reserves a reset purpose.
- Moderator access is granted explicitly through the database; it is not self-service.
- The moderator interface and moderation APIs require an authenticated participant with the moderator role.

## 6. Current verification evidence

Feature branch: `feat/ifd-backend-encounter-confessional`  
Verified commit: `99f2faed5b7e442ec516acd3ccb51abcc6c7819d`  
GitHub Actions run: [IFD Backend Unit Tests — run 78](https://github.com/FreeBeat222/IdentityFieldDynamics/actions/runs/49323701892)

At that commit:

- 38 Node.js tests passed; 0 failed.
- The additive migration applied successfully to disposable MySQL 8.4 CI.
- The Confessional MySQL integration test passed.
- `npm audit` reported 0 vulnerabilities.
- The workflow job completed successfully.

This evidence verifies the feature-branch code in CI. It does not establish that the live GoDaddy environment is configured or that production deployment has occurred.

## 7. Change-control boundary

This plan does not authorize a merge to `main`, a production database migration, DNS changes, or deployment. Those remain separate actions requiring explicit approval after the live hosting and database configuration have been verified.
