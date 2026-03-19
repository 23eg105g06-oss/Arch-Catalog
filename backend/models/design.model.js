// models/design.model.js
// Defines the schema for a "Design" in our database.

const mongoose = require('mongoose');

const designSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true }, // Keeping original ID for mapping
    name: { type: String, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    materials: { type: String, required: true },
    dimensions: { type: String, required: true },
    cost: { type: String, required: true }
});

const Design = mongoose.model('Design', designSchema);
module.exports = Design;
