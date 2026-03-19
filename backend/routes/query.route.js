// routes/query.routes.js

const express = require('express');
const router = express.Router();
const Query = require('../models/query.model.js');

// --- Controller Logic ---
const submitQuery = async (req, res) => {
    const { name, email, message } = req.body;
    try {
        const newQuery = await Query.create({ name, email, message });
        res.status(201).json(newQuery);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// --- Route Definition ---
// POST /api/query/submit
// This is a public endpoint for the contact form.
router.post('/submit', submitQuery);

module.exports = router;