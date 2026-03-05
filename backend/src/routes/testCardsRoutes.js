const express = require('express');
const router = express.Router();
const testCardController = require('../controllers/testCardsController');

router.get('/', testCardController.getExpensiveCards);

module.exports = router;