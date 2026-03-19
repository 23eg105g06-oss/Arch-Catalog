// models/user.model.js
// This file defines the schema for a "User" in our database.

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// A schema is a blueprint for the data.
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true // Removes whitespace from both ends
    },
    email: {
        type: String,
        required: true,
        unique: true, // Each email must be unique
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'], // Role can only be 'user' or 'admin'
        default: 'user'
    }
}, { timestamps: true }); // Automatically add 'createdAt' and 'updatedAt' fields

// --- Password Hashing Middleware ---
// Before saving a new user, we automatically hash their password for security.
// We use a 'pre-save' hook from Mongoose.
userSchema.pre('save', async function(next) {
    // Only hash the password if it has been modified (or is new)
    if (!this.isModified('password')) {
        return next();
    }
    // Generate a "salt" to add to the hash, making it more secure
    const salt = await bcrypt.genSalt(10);
    // Hash the password with the salt
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// --- Password Comparison Method ---
// We add a custom method to the user schema to compare a candidate password
// with the stored hashed password during login.
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Create the model from the schema and export it
const User = mongoose.model('User', userSchema);
module.exports = User;
