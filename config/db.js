const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../database/budget.db');

let dbInstance = null;

async function initDB() {
  if (dbInstance) return dbInstance;

  dbInstance = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await dbInstance.run('PRAGMA foreign_keys = ON');

  await dbInstance.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL
    )
  `);

  await dbInstance.run(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      type TEXT NOT NULL,
      category_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE CASCADE
    )
  `);

  const checkCats = await dbInstance.get('SELECT COUNT(*) as count FROM categories');
  if (checkCats.count === 0) {
    // --- INCOME CATEGORIES ---
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Salary', 'income')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Allowance', 'income')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Gift Cards', 'income')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Scholarship/Stipend', 'income')");

    // --- EXPENSE CATEGORIES ---
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Food & Groceries', 'expense')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Rent & Housing', 'expense')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Utilities & Internet', 'expense')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Transportation', 'expense')");
    await dbInstance.run("INSERT INTO categories (name, type) VALUES ('Entertainment', 'expense')");
  }

  return dbInstance;
}

module.exports = {
  prepare: (sql) => {
    return {
      all: async () => {
        const db = await initDB();
        return await db.all(sql);
      },
      run: async (...params) => {
        const db = await initDB();
        const result = await db.run(sql, ...params);
        return { lastInsertRowid: result.lastID, changes: result.changes };
      }
    };
  }
};