function createDatabase({ mysql, config, connectionLimit = 10 }) {
  if (!mysql || typeof mysql.createPool !== "function") {
    throw new TypeError("A mysql2-compatible createPool implementation is required.");
  }
  if (!Number.isSafeInteger(connectionLimit) || connectionLimit < 1) {
    throw new TypeError("connectionLimit must be a positive safe integer.");
  }

  const pool = mysql.createPool({
    ...config,
    waitForConnections: true,
    connectionLimit,
    queueLimit: 0,
    enableKeepAlive: true
  });

  return {
    pool,

    async withDb(callback) {
      if (typeof callback !== "function") {
        throw new TypeError("withDb requires a callback.");
      }
      const connection = await pool.getConnection();
      try {
        return await callback(connection);
      } finally {
        connection.release();
      }
    },

    close() {
      return pool.end();
    }
  };
}

module.exports = { createDatabase };
