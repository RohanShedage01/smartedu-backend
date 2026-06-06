const express = require('express');
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');

const router = express.Router();

// All admin routes are protected
router.get('/dashboard/stats', authenticate, isAdmin, adminController.getDashboardStats);
router.get('/users', authenticate, isAdmin, adminController.getAllUsers);
router.put('/users/:id', authenticate, isAdmin, adminController.manageUser);
router.get('/logs', authenticate, isAdmin, adminController.getSystemLogs);

module.exports = router;
