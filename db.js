const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./college_assistant.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        phone TEXT PRIMARY KEY,
        name TEXT
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS assignments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT,
        subject TEXT,
        deadline DATE
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS exams (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone TEXT,
        subject TEXT,
        exam_date DATE
    )`);
});

module.exports = db;
