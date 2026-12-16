
// npm run create-user -- <perdoruesi> <fjalekalimi> <RECEPSIONIST|TRAJNER> <emri> <mbiemri>

const bcrypt = require('bcryptjs');
const { pool, runInTransaction } = require('../src/common/db');

async function main() {
  const [username, password, role, firstName, lastName] = process.argv.slice(2);
  if (!lastName || !['RECEPSIONIST', 'TRAJNER'].includes(role) || password.length < 8) {
    throw new Error('Përdorimi: <perdoruesi> <fjalekalimi, min 8> <RECEPSIONIST|TRAJNER> <emri> <mbiemri>');
  }
  const hash = await bcrypt.hash(password, 10);
  await runInTransaction(async (conn) => {
    const [staff] = await conn.execute('INSERT INTO staff (first_name, last_name, type) VALUES (?, ?, ?)', [firstName, lastName, role]);
    await conn.execute('INSERT INTO users (username, password_hash, role, staff_id) VALUES (?, ?, ?, ?)', [username, hash, role, staff.insertId]);
  });
  console.log('Përdoruesi u krijua.');
}

main()
  .catch((error) => { console.error(error.message); process.exitCode = 1; })
  .finally(() => pool.end());
