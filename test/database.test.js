const test = require("node:test");
const assert = require("node:assert/strict");
const { createDatabase } = require("../lib/database");

function fakeMysql() {
  const calls = { config: null, acquired: 0, released: 0, ended: 0 };
  const connection = {
    release() { calls.released += 1; },
    async query(sql) { return [sql]; }
  };
  const pool = {
    async getConnection() { calls.acquired += 1; return connection; },
    async end() { calls.ended += 1; }
  };
  return {
    calls,
    mysql: {
      createPool(config) { calls.config = config; return pool; }
    }
  };
}

test("creates a bounded reusable pool with explicit queue behavior", () => {
  const fake = fakeMysql();
  const database = createDatabase({
    mysql: fake.mysql,
    config: { host: "db.example", database: "ifd" },
    connectionLimit: 7
  });

  assert.equal(fake.calls.config.host, "db.example");
  assert.equal(fake.calls.config.waitForConnections, true);
  assert.equal(fake.calls.config.connectionLimit, 7);
  assert.equal(fake.calls.config.queueLimit, 0);
  assert.equal(fake.calls.config.enableKeepAlive, true);
  assert.equal(database.pool !== undefined, true);
});

test("releases a pooled connection after a successful operation", async () => {
  const fake = fakeMysql();
  const database = createDatabase({ mysql: fake.mysql });
  const result = await database.withDb(connection => connection.query("SELECT 1"));

  assert.deepEqual(result, ["SELECT 1"]);
  assert.equal(fake.calls.acquired, 1);
  assert.equal(fake.calls.released, 1);
});

test("releases a pooled connection when the operation throws", async () => {
  const fake = fakeMysql();
  const database = createDatabase({ mysql: fake.mysql });

  await assert.rejects(
    database.withDb(async () => { throw new Error("query failed"); }),
    /query failed/
  );
  assert.equal(fake.calls.acquired, 1);
  assert.equal(fake.calls.released, 1);
});

test("closes the pool and rejects invalid configuration", async () => {
  const fake = fakeMysql();
  const database = createDatabase({ mysql: fake.mysql });
  await database.close();
  assert.equal(fake.calls.ended, 1);

  assert.throws(
    () => createDatabase({ mysql: fake.mysql, connectionLimit: 0 }),
    /positive safe integer/
  );
  assert.throws(
    () => createDatabase({ mysql: {}, connectionLimit: 1 }),
    /createPool/
  );
});
