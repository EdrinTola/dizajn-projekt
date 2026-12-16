const mysql = require('mysql2/promise');
const config = require('../config');

const pool = mysql.createPool(config.db);

// Të gjitha pyetjet brenda `work` duhet të përdorin `conn`.
async function runInTransaction(work) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await work(conn);
    await conn.commit();
    return result;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

module.exports = { pool, runInTransaction };
