const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data.sqlite3');
const db = new Database(DB_PATH);

function init() {
  // Users table
  db.prepare(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`
  ).run();
}

module.exports = {
  db,
  init,
  run: (sql, params) => db.prepare(sql).run(params),
  get: (sql, params) => db.prepare(sql).get(params),
  all: (sql, params) => db.prepare(sql).all(params),
};
