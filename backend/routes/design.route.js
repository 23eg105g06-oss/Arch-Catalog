// routes/design.routes.js & controllers/design.controller.js
// Combined for simplicity as it only has one function.

const express = require('express');
const router = express.Router();
const Design = require('../models/design.model.js');

// --- Controller Logic ---
const getDesigns = async (req, res) => {
    try {
        // Find all designs in the database
        const designs = await Design.find({});
        res.json(designs);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// --- Route Definition ---
// GET /api/designs
// This endpoint is public and doesn't require authentication.
router.get('/', getDesigns);

module.exports = router;
