// index.js
const Database = require('better-sqlite3');

// 1. Create or open a database file
const db = new Database('mydb.sqlite');

// 2. Create a table if it doesn’t exist
db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age INTEGER
  )
`).run();

// 3. Insert some data
const insert = db.prepare('INSERT INTO users (name, age) VALUES (?, ?)');
insert.run('Alice', 25);
insert.run('Bob', 30);

// 4. Query the data
const rows = db.prepare('SELECT * FROM users').all();
console.log('Users:', rows);
