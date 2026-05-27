const bcrypt = require('bcryptjs');
const hash = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';
const passwords = ['admin', 'admin123', 'password', '123456', '1234'];
async function check() {
  for (const p of passwords) {
    const ok = await bcrypt.compare(p, hash);
    console.log(p + ':', ok);
  }
  process.exit(0);
}
check();
