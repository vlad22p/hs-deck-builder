const express = require('express');
const router = express.Router();
const { getAllCards } = require('../controllers/cardsController');

router.get('/', getAllCards);

module.exports = router;