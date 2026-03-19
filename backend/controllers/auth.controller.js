// controllers/auth.controller.js
// Contains the logic for handling user registration and login.

const User = require('../models/user.model.js');
const Cart = require('../models/cart.model.js');
const jwt = require('jsonwebtoken');

// --- Utility Function to Generate JWT ---
const generateToken = (id) => {
    // A JWT is created with the user's ID as the payload.
    // The 'JWT_SECRET' is a secret key stored in our .env file.
    // The token expires in 30 days.
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// --- Register a New User ---
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if a user with this email already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create a new user instance
        const user = await User.create({
            name,
            email,
            password, // The password will be hashed by the pre-save middleware in the model
        });
        
        // When a user registers, also create an empty cart for them
        await Cart.create({ user: user._id, items: [] });


        if (user) {
            // If user creation is successful, send back user info and a token
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// --- Login an Existing User ---
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find the user by email
        const user = await User.findOne({ email });

        // If user exists and password matches, send back user info and a token
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { registerUser, loginUser };
