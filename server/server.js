require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = require('./app');

const server = express();
const PORT = process.env.PORT || 3000;

server.use(cors());
server.use(express.json());
server.use(express.static(path.join(__dirname, '..')));

// Use the app logic from app.js
server.use('/api', app);

server.listen(PORT, () => {
    console.log(`HandyLink Server running on http://localhost:${PORT}`);
});
