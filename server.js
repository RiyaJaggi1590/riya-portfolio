const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// --- DATABASE CONNECTION ---
const mongoURI = process.env.MONGO_URI;
if (mongoURI && mongoURI !== 'your_mongodb_connection_string_here') {
    mongoose.connect(mongoURI)
        .then(() => console.log('✨ Aurora DB Online and Secured'))
        .catch(err => console.error('❌ Database connection error:', err.message));
} else {
    console.log('⚠️ Warning: Valid MONGO_URI not found. Running in offline mode.');
}

// --- DATABASE SCHEMA ---
const Message = mongoose.model('RiyaMessage', new mongoose.Schema({
    name: String, 
    email: String, 
    message: String, 
    date: { type: Date, default: Date.now }
}));

// --- ROUTES ---
app.post('/api/contact', async (req, res) => {
    try {
        const msg = new Message(req.body);
        await msg.save();
        res.status(201).json({ success: true });
    } catch (err) { 
        res.status(500).send(err); 
    }
});

// Catch-all route to serve the HTML (Express 5 Compatible)
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// --- START SERVER ---
const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`🚀 Riya's Portfolio Live on port ${PORT}`));