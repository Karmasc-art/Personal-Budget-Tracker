const Transaction = require('../models/transactionModel');

exports.getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.getAll();
    res.status(200).json(transactions);
  } catch (error) { next(error); }
};

exports.createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category_id } = req.body;
    if (!title || !amount || !type) return res.status(400).json({ error: 'All required fields must be provided' });
    const id = await Transaction.create({ title, amount, type, category_id });
    res.status(201).json({ message: 'Transaction created', id });
  } catch (error) { next(error); }
};

exports.updateTransaction = async (req, res, next) => {
  try {
    const changes = await Transaction.update(req.params.id, req.body);
    if (!changes) return res.status(404).json({ error: 'Transaction not found' });
    res.status(200).json({ message: 'Transaction updated' });
  } catch (error) { next(error); }
};

exports.deleteTransaction = async (req, res, next) => {
  try {
    const changes = await Transaction.delete(req.params.id);
    if (!changes) return res.status(404).json({ error: 'Transaction not found' });
    res.status(200).json({ message: 'Transaction deleted' });
  } catch (error) { next(error); }
};