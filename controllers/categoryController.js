const Category = require('../models/categoryModel');

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.getAll();
    res.status(200).json(categories);
  } catch (error) { next(error); }
};

exports.createCategory = async (req, res, next) => {
  try {
    const { name, type } = req.body;
    if (!name || !type) return res.status(400).json({ error: 'Name and type required' });
    const id = await Category.create({ name, type });
    res.status(201).json({ message: 'Category created', id });
  } catch (error) { next(error); }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const changes = await Category.update(req.params.id, req.body);
    if (!changes) return res.status(404).json({ error: 'Category not found' });
    res.status(200).json({ message: 'Category updated' });
  } catch (error) { next(error); }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    const changes = await Category.delete(req.params.id);
    if (!changes) return res.status(404).json({ error: 'Category not found' });
    res.status(200).json({ message: 'Category deleted' });
  } catch (error) { next(error); }
};