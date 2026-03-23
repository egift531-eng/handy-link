require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = require('./src/app');

const server = express();
const PORT = process.env.PORT || 3000;

server.use(cors());
server.use(express.json());
server.use(express.static(path.join(__dirname, 'public')));

// Use the app logic from src/app.js
server.use('/api', app);

server.listen(PORT, () => {
    console.log(`HandyLink Server running on http://localhost:${PORT}`);
});
