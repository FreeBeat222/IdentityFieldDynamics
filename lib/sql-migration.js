function splitSqlStatements(sql) {
  if (typeof sql !== "string") {
    throw new TypeError("SQL migration content must be a string.");
  }

  return sql
    .split(/;\\s*(?:\\r?\\n|$)/)
    .map(statement => statement.trim())
    .filter(statement => {
      if (!statement) return false;
      return statement.split(/\\r?\\n/).some(line => {
        const value = line.trim();
        return value && !value.startsWith("--");
      });
    });
}

async function applySqlMigration({ sql, query }) {
  if (typeof query !== "function") {
    throw new TypeError("A query function is required to apply a SQL migration.");
  }

  const statements = splitSqlStatements(sql);
  for (const statement of statements) {
    await query(statement);
  }
  return statements.length;
}

module.exports = { splitSqlStatements, applySqlMigration };
