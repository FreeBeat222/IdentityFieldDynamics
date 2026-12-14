const test = require("node:test");
const assert = require("node:assert/strict");
const { splitSqlStatements, applySqlMigration } = require("../lib/sql-migration");

test("splits CREATE statements while preserving SQL after comment lines", () => {
  const sql = [
    "-- migration header",
    "CREATE TABLE one (id INT);",
    "-- table two",
    "CREATE TABLE two (id INT);",
    "CREATE TABLE three (id INT);"
  ].join("\n");
  const statements = splitSqlStatements(sql);
  assert.equal(statements.length, 3);
  assert.match(statements[0], /CREATE TABLE one/);
  assert.match(statements[1], /CREATE TABLE two/);
  assert.match(statements[2], /CREATE TABLE three/);
});

test("applies statements sequentially and returns the applied count", async () => {
  const calls = [];
  const count = await applySqlMigration({
    sql: "CREATE TABLE one (id INT);\nCREATE TABLE two (id INT);",
    query: async statement => { calls.push(statement); }
  });
  assert.equal(count, 2);
  assert.equal(calls.length, 2);
  assert.match(calls[0], /CREATE TABLE one/);
  assert.match(calls[1], /CREATE TABLE two/);
});

test("stops immediately when a migration statement fails", async () => {
  const calls = [];
  await assert.rejects(applySqlMigration({
    sql: "CREATE TABLE one (id INT);\nCREATE TABLE two (id INT);",
    query: async statement => {
      calls.push(statement);
      if (/two/.test(statement)) throw new Error("migration failure");
    }
  }), /migration failure/);
  assert.equal(calls.length, 2);
});

test("rejects invalid migration inputs", async () => {
  assert.throws(() => splitSqlStatements(null), /must be a string/);
  await assert.rejects(applySqlMigration({ sql: "SELECT 1;" }), /query function/);
});
