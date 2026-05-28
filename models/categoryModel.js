const db = require('../config/db');

exports.getAll = async () => {
  return await db.prepare('SELECT * FROM categories').all();
};

exports.create = async ({ name, type }) => {
  const result = await db.prepare(`INSERT INTO categories (name, type) VALUES (?, ?)`).run(name, type);
  return result.lastInsertRowid;
};

exports.update = async (id, data) => {
  const result = await db.prepare(`UPDATE categories SET name=?, type=? WHERE id=?`).run(data.name, data.type, id);
  return result.changes;
};

exports.delete = async (id) => {
  const result = await db.prepare('DELETE FROM categories WHERE id=?').run(id);
  return result.changes;
};