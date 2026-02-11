const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./music.db");

// Create songs table if it doesn't exist
db.serialize(() => {
db.run(`
CREATE TABLE IF NOT EXISTS songs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    artist TEXT,
    album TEXT,
    file_path TEXT
)
`);
});

module.exports = db;
