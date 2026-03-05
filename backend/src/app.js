const express = require('express');
const cors = require('cors');
const testCardRoutes = require('./routes/testCardsRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/', testCardRoutes);

module.exports = app;