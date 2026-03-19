// models/cart.model.js
// Defines the schema for a user's "Cart" or selection list.

const mongoose = require('mongoose');
const { Schema } = mongoose;

const cartSchema = new mongoose.Schema({
    user: {
        type: Schema.Types.ObjectId, // A special type for MongoDB ObjectIDs
        ref: 'User',                 // This creates a reference to the 'User' model
        required: true,
        unique: true                 // Each user has only one cart
    },
    items: [{
        type: Schema.Types.ObjectId, // An array of references to 'Design' items
        ref: 'Design'
    }]
}, { timestamps: true });

const Cart = mongoose.model('Cart', cartSchema);
module.exports = Cart;
