// controllers/admin.controller.js

const User = require('../models/user.model.js');
const Cart = require('../models/cart.model.js');
const Query = require('../models/query.model.js');

const getAdminData = async (req, res) => {
    try {
        // Fetch all data needed for the admin dashboard in parallel for efficiency
        const [users, carts, queries] = await Promise.all([
            User.find({}).select('-password'), // Get all users, exclude passwords
            Cart.find({}).populate('user', 'name email').populate('items'), // Get all carts, populate user and item details
            Query.find({}).sort({ createdAt: -1 }), // Get all queries, newest first
        ]);
        
        res.json({ users, carts, queries });
        
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getAdminData };
