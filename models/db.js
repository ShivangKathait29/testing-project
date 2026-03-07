const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

// Initialize the database with some vulnerable data
db.serialize(() => {
  db.run("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT, role TEXT)");
  db.run("INSERT INTO users (username, password, role) VALUES ('admin', 'admin123', 'admin')");
  db.run("INSERT INTO users (username, password, role) VALUES ('user', 'user123', 'user')");
});

// HARDCODED SECRET: A mock API key in the database helper
const DATABASE_SECRET_KEY = "SECRET-DATABASE-ACCESS-KEY-12345";

module.exports = db;
