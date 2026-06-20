const Database = require('better-sqlite3');

const db = new Database('db.sqlite');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE
  )
`);

console.log('Conectado ao banco de dados SQLite.');
module.exports = db;