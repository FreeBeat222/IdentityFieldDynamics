# IFD Unified Node.js Application — Deployment Plan

**Status:** Shared-pool implementation prepared on `feat/confessional-shared-godaddy-db-pool`; awaiting database verification and deployment.  
**Target:** Extend the existing GoDaddy Node.js application that serves `identityfielddynamics.com`.  
**Architecture:** One Node.js application, one Express server, one existing GoDaddy-managed database pool, existing IFD website plus THE CONFESSIONAL.

## 1. Verified application fit

- The existing application entry point is `server.js`.
- The package start command is `node server.js`.
- The participant layer is integrated into that same Express application; it does not require a second Node.js app or a separate domain.
- Existing public-site files and routes remain in the application. The Confessional adds participant pages, API routes, repository/authentication logic, migration, tests, and operational documentation.
- All application features use the existing `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` configuration and the same connection pool. The pool defaults to 10 connections and can be changed with `DB_CONNECTION_LIMIT`.
- The application no longer opens a separate `CONFESSIONAL_DB_*` pool or connects to the cPanel database host. Existing `CONFESSIONAL_DB_*` secrets are not read by this implementation.

## 2. Hosted application configuration

Preserve the existing database settings already used by the live website. They serve the IFD/research-intake data and THE CONFESSIONAL through one shared pool. Do not repoint or otherwise change the existing `DB_*` variables. Do not copy credentials into source control or chat.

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
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Existing live GoDaddy-managed application database; shared by IFD/research-intake and THE CONFESSIONAL |
| `DB_CONNECTION_LIMIT` | Optional; defaults to `10` |

The prior `CONFESSIONAL_DB_*` settings are obsolete for this implementation. They may be removed from hosting secrets after the shared-pool deployment is confirmed healthy; they are not required for runtime.

The GoDaddy gateway mode does not require SMTP host or mailbox credentials. If the gateway is unavailable and SMTP is selected instead, configure the provider's exact host, port, TLS mode, and credentials; do not guess them.

Use a Node.js runtime supported by the hosting plan and the locked dependencies. The CI environment currently tests with Node.js 22.

## 3. Database change procedure

The participant schema is an additive migration. It must be applied to the exact database identified by the live app's existing `DB_NAME` configuration—not to `ifd_test` unless that is confirmed to be the live app database:

`migrations/2026-12-14-001-confessional-core.sql`

The application does **not** apply this migration automatically.

Before production application:

1. Identify the exact database name and MySQL-compatible server version used by the live app, without exposing credentials.
2. Take a database backup and verify that it can be restored.
3. Confirm that none of the eight Confessional table names already exist in the target database; if any do, inspect them rather than overwriting them.
4. Review the migration against that server version and the existing schema.
5. Apply the migration once, deliberately, to the live app database.
6. Verify all eight tables, indexes, and foreign keys.
7. Only then enable public registration.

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

Original feature branch: `feat/ifd-backend-encounter-confessional`  
Shared-pool implementation branch: `feat/confessional-shared-godaddy-db-pool`  
Shared-pool implementation commit: recorded in Git history; runtime deployment and database migration remain pending.  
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


## 8. Shared-pool restoration change

The shared-pool implementation removes the independent Confessional connection pool and injects the existing `withDb` function into both the Confessional repository and authentication service. This directly removes the cPanel-host connection attempt that produced `ETIMEDOUT`.

This is an application-code correction only. It does not move, copy, or delete database records, and it does not apply the migration. The eight-table schema already installed in cPanel `ifd_test` remains untouched as a reference/test copy. Before publishing this branch, identify and back up the live GoDaddy-managed database, then apply the additive migration there exactly once. The current live `DB_*` destination and its server version have not yet been independently verified in this repository workflow.
