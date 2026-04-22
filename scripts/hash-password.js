/**
 * Generate a bcrypt hash for manual barber account setup.
 * Usage: node scripts/hash-password.js "yourPlainPassword"
 */
const bcrypt = require('bcryptjs');

const plain = process.argv[2];
if (!plain) {
  console.error('Usage: node scripts/hash-password.js "plainPassword"');
  process.exit(1);
}

const hash = bcrypt.hashSync(plain, 12);
console.log(hash);
