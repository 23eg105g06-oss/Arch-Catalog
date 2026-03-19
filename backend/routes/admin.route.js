// routes/admin.routes.js

const express = require('express');
const router = express.Router();
const { getAdminData } = require('../controllers/admin.controller.js');
const { protect, admin } = require('../middleware/auth.middleware.js');

// GET /api/admin/data
// This route is doubly protected. The user must be logged in ('protect') AND be an admin ('admin').
router.get('/data', protect, admin, getAdminData);

module.exports = router;
