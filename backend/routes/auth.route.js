// routes/auth.routes.js
// Defines the API endpoints for user authentication (register and login).

const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/auth.controller');

// POST /api/auth/register
// When a POST request is made to this URL, the registerUser function from the controller is executed.
router.post('/register', registerUser);

// POST /api/auth/login
// When a POST request is made to this URL, the loginUser function from the controller is executed.
router.post('/login', loginUser);

module.exports = router;
