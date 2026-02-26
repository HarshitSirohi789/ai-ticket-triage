const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./tickets.db");

db.run(`
CREATE TABLE IF NOT EXISTS tickets(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 message TEXT,
 category TEXT,
 priority TEXT,
 keywords TEXT,
 confidence REAL
)
`);

module.exports = db;