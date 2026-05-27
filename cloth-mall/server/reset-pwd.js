const bcrypt = require('bcryptjs');
const db = require('./db');

async function run() {
  const hash = await bcrypt.hash('admin', 10);
  console.log('New hash for "admin":', hash);
  await db.pool.execute('UPDATE users SET password = ?', [hash]);
  console.log('All users password reset to: admin');
  process.exit(0);
}
run().catch(e => { console.error(e); process.exit(1); });
