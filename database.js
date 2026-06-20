const Database = require('better-sqlite3');

const db = new Database('db.sqlite');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE
  )
`);

console.log('\x1b[32m%s\x1b[0m', 'Conectado ao banco de dados SQLite.');
module.exports = db;