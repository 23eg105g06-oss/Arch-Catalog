// controllers/cart.controller.js

const Cart = require('../models/cart.model.js');
const Design = require('../models/design.model.js');

// --- Get User's Cart ---
const getCart = async (req, res) => {
    try {
        // Find the cart belonging to the logged-in user (req.user is from the 'protect' middleware)
        // .populate() is a powerful Mongoose feature. It automatically replaces the
        // design IDs in the 'items' array with the full design documents.
        const cart = await Cart.findOne({ user: req.user._id }).populate('items');

        if (cart) {
            res.json(cart.items); // Send back only the array of design items
        } else {
            res.status(404).json({ message: 'Cart not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// --- Add Item to Cart ---
const addToCart = async (req, res) => {
    const { designId } = req.body; // The frontend will send the ID of the design to add

    try {
        // Find the design in the database by its original 'id' field, not the MongoDB '_id'
        const designToAdd = await Design.findOne({ id: designId });
        if (!designToAdd) {
            return res.status(404).json({ message: 'Design not found' });
        }

        // Find the user's cart
        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
             return res.status(404).json({ message: 'Cart not found' });
        }

        // Check if the item is already in the cart to prevent duplicates
        const itemExists = cart.items.some(itemId => itemId.equals(designToAdd._id));
        
        if (itemExists) {
            return res.status(400).json({ message: 'Design already in cart' });
        }

        // Add the design's MongoDB '_id' to the cart's items array and save
        cart.items.push(designToAdd._id);
        await cart.save();

        // Populate the updated cart and send it back
        const updatedCart = await Cart.findById(cart._id).populate('items');
        res.status(200).json(updatedCart.items);

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getCart, addToCart };
