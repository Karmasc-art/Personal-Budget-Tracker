const db = require('../config/db');

exports.getAll = async () => {
  return await db.prepare(`
    SELECT transactions.*, categories.name AS category_name
    FROM transactions
    LEFT JOIN categories ON transactions.category_id = categories.id
    ORDER BY created_at DESC
  `).all();
};

exports.create = async ({ title, amount, type, category_id }) => {
  const result = await db.prepare(`
    INSERT INTO transactions (title, amount, type, category_id) VALUES (?, ?, ?, ?)
  `).run(title, amount, type, category_id);
  return result.lastInsertRowid;
};

exports.update = async (id, data) => {
  const result = await db.prepare(`
    UPDATE transactions SET title=?, amount=?, type=?, category_id=? WHERE id=?
  `).run(data.title, data.amount, data.type, data.category_id, id);
  return result.changes;
};

exports.delete = async (id) => {
  const result = await db.prepare(`DELETE FROM transactions WHERE id=?`).run(id);
  return result.changes;
};