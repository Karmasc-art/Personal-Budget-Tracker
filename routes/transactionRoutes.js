const express = require('express');
const router = express.Router();

const controller = require('../controllers/transactionController');

router.get('/', controller.getTransactions);
router.post('/', controller.createTransaction);
router.put('/:id', controller.updateTransaction);
router.delete('/:id', controller.deleteTransaction);

module.exports = router;