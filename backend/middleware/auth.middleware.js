// middleware/auth.middleware.js
// This file contains middleware to protect routes that require a user to be logged in.

const jwt = require('jsonwebtoken');
const User = require('../models/user.model.js');

const protect = async (req, res, next) => {
    let token;

    // The token is expected to be in the 'Authorization' header, formatted as "Bearer [token]".
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 1. Get token from header
            token = req.headers.authorization.split(' ')[1];

            // 2. Verify the token using our secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 3. Find the user associated with the token's ID
            // We attach the user object to the request, excluding the password.
            req.user = await User.findById(decoded.id).select('-password');
            
            // 4. If the user is found, proceed to the next function in the chain (the actual route controller).
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    // This middleware checks if the logged-in user (attached by the 'protect' middleware) is an admin.
    if (req.user && req.user.role === 'admin') {
        next(); // If admin, proceed.
    } else {
        res.status(403).json({ message: 'Not authorized as an admin' }); // 403 Forbidden
    }
};


module.exports = { protect, admin };
