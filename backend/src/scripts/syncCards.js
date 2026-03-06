require('dotenv').config({ path: '../../.env' });
const Card = require('../models/cardsModel'); 
const sequelize = require('../db'); 

function getBlizzardToken() {
    const clientId = process.env.BLIZZARD_CLIENT_ID;
    const clientSecret = process.env.BLIZZARD_CLIENT_SECRET;

    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    return fetch('https://eu.battle.net/oauth/token', {
        method: 'POST',
        headers: {
            'Authorization': `Basic ${credentials}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'grant_type=client_credentials',
    })
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            return response.json();
        })
        .then(data => {
            console.log('Access token:', data.access_token);
            return data.access_token;
        })
        .catch(error => {
            console.error('Error getting token:', error);
        });
}

async function getCards(token) {
    const allCards = [];
    const ignoredCards = new Set();
    const allCardIds = new Set();

    let page = 1;
    let pageCount = 1;

    while (page <= pageCount) {
        const url = `https://eu.api.blizzard.com/hearthstone/cards?locale=en_US&pageSize=200&page=${page}`;

        const response = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();
        pageCount = data.pageCount;
        console.log(`Processing page ${page}/${pageCount}`);

        data.cards.forEach(card => {
            if (!ignoredCards.has(card.id)) {
                allCards.push(card);
                allCardIds.add(card.id);
            }

            if (card.copyOfCardId) {
                card.copyOfCardId.forEach(id => {
                    if (!allCardIds.has(id)) ignoredCards.add(id);
                });
            }
        });

        page++;
    }

    console.log("Total cards:", allCards.length);
    return allCards;
}

async function saveCardsToDB(allCards) {
    try {
        await sequelize.authenticate();
        console.log('DB connection successful');

        for (const cardData of allCards) {
            await Card.findOrCreate({
                where: { id: cardData.id },
                defaults: {
                    collectible: cardData.collectible,
                    slug: cardData.slug,
                    name: cardData.name,
                    cost: cardData.manaCost,
                    classId: cardData.classId,
                    multiClassIds: cardData.multiClassIds,
                    cardTypeId: cardData.cardTypeId,
                    cardSetId: cardData.cardSetId,
                    rarityId: cardData.rarityId,
                    attack: cardData.attack,
                    health: cardData.health,
                    text: cardData.text,
                    flavorText: cardData.flavorText,
                    artistName: cardData.artistName,
                    image: cardData.image,
                    imageGold: cardData.imageGold,
                    cropImage: cardData.cropImage,
                    keywordIds: cardData.keywordIds,
                    isZilliaxFunctionalModule: cardData.isZilliaxFunctionalModule,
                    isZilliaxCosmeticModule: cardData.isZilliaxCosmeticModule
                }
            });
        }

        console.log('All cards saved to database successfully!');
    } catch (error) {
        console.error('Error saving cards to DB:', error);
    }
}

getBlizzardToken().then(async token => {
    console.log('Tokenul disponibil:', token);
    const allCards = await getCards(token);
    await saveCardsToDB(allCards);
});