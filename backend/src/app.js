const express = require('express');
const cors = require('cors');
const cardsRoutes = require('./routes/cardsRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/', cardsRoutes);

module.exports = app;