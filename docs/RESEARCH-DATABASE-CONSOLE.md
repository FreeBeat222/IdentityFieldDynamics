# IFD Research Database Console

## Purpose

The Research Database Console provides the site owner with authenticated, read-only access to the existing `research_intake` table. It uses the Node.js application's existing `mysql2` connection pool and does not create a second database, table, or external service.

Route: `/research/console`

## Administrator authentication

Set the following secret in the GoDaddy Node.js application's environment variables:

- Name: `IFD_RESEARCH_ADMIN_PASSWORD`
- Value: a unique, randomly generated password of at least 32 characters.

Do not commit this value to Git, put it in a website file, or send it through email. Store it in a password manager. The application refuses administrator sign-in if the variable is absent or shorter than 32 characters.

Authentication uses:
- HTTPS-only Secure cookie in production.
- HttpOnly and SameSite=Strict cookie attributes.
- A signed session that expires after four hours.
- Timing-safe password comparison.
- Five failed login attempts per IP per 15-minute window (in-memory rate limit).
- Same-origin checks on login and logout.

Changing the environment password invalidates existing signed sessions. Logout clears the browser cookie. The credential is not stored in the database.

## Capabilities

- Paginated record listing and text search.
- Individual record inspection.
- Descriptive aggregate counts by encounter type, reported persistence, and repeatability.
- JSON backup export, including the original submitted payload.
- CSV export for spreadsheet analysis.

The console is read-only. It does not edit, delete, or reinterpret source records. Observation/evidence fields and submitter interpretation/research-question fields are displayed in separate sections. Aggregate counts are descriptive summaries, not validated findings.

## Export limits

Each full export is limited to 10,000 records to avoid unbounded memory use in the hosted Node.js process. The JSON export is the preferred preservation copy because it retains structured values and the original submitted payload. Keep exported backups somewhere separate from the hosting account.

## Existing database

The console reads the existing `research_intake` table through the same `withDb` pool used by the live Research Intake endpoint. No migration is required for this console.
