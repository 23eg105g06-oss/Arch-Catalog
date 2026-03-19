// server.js
// This is the main file that starts our backend server.

// Import necessary packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Allows us to use environment variables from a .env file

// Import route handlers
const authRoutes = require('./routes/auth.routes');
const designRoutes = require('./routes/design.routes');
const cartRoutes = require('./routes/cart.routes');
const queryRoutes = require('./routes/query.routes');
const adminRoutes = require('./routes/admin.routes');
const seedRoutes = require('./routes/seed.routes');

// Initialize the Express application
const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
// CORS (Cross-Origin Resource Sharing): Allows the frontend (running on a different port) to communicate with this backend.
app.use(cors());
// Express JSON Parser: Allows the server to understand and process incoming request bodies in JSON format.
app.use(express.json());

// --- Database Connection ---
// Connect to MongoDB Atlas using the connection string from our environment variables.
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("Successfully connected to MongoDB Atlas!"))
.catch(err => console.error("Error connecting to MongoDB:", err));

// --- API Routes ---
// We organize our API endpoints by their function.
app.use('/api/auth', authRoutes);       // Routes for user signup and login
app.use('/api/designs', designRoutes);  // Routes for fetching design data
app.use('/api/cart', cartRoutes);       // Routes for managing user carts
app.use('/api/query', queryRoutes);     // Routes for handling contact form submissions
app.use('/api/admin', adminRoutes);     // Routes for the admin dashboard
app.use('/api/seed', seedRoutes);       // A special route to initially populate the database

// --- Start the Server ---
// The server starts listening for requests on the specified port.
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
