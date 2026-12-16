const { pool } = require('../db');

async function getStaff(staffId) {
  const [[staff]] = await pool.execute(
    'SELECT id, first_name AS firstName, last_name AS lastName, type FROM staff WHERE id = ?',
    [staffId],
  );
  return staff ?? null;
}

module.exports = { getStaff };
