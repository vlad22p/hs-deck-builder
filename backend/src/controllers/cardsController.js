const Card = require('../models/cardsModel');

async function getAllCards(req, res) {
    try {
        const cards = await Card.findAll({
            order: [['name', 'ASC']]
        });
        res.json(cards);
    } catch (error) {
        console.error('Error fetching cards:', error);
        res.status(500).json({ error: 'Failed to fetch cards' });
    }
}

module.exports = {
    getAllCards,
};