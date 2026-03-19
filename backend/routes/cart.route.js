// routes/cart.routes.js

const express = require('express');
const router = express.Router();
const { getCart, addToCart } = require('../controllers/cart.controller.js');
const { protect } = require('../middleware/auth.middleware.js');

// These routes are protected. A user must be logged in to access them.
// The 'protect' middleware will run before the controller functions.

// GET /api/cart/ - Get the logged-in user's cart
router.get('/', protect, getCart);

// POST /api/cart/add - Add a design to the logged-in user's cart
router.post('/add', protect, addToCart);

module.exports = router;
