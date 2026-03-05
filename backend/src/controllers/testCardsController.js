const TestCard = require('../models/testCardsModel');
const { Op } = require('sequelize'); 


async function getTestCards(req, res) {
  try {
    const cards = await TestCard.findAll();
    res.json(cards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'DB error' });
  }
}

async function getExpensiveCards(req, res) {
  try {
    const cards = await TestCard.findAll({
      where: {
        cost: { [Op.gt]: 4 }
      }
    });
    res.json(cards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'DB error' });
  }
}


module.exports = {
  getTestCards,
  getExpensiveCards
};