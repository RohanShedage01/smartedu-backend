const express = require('express');
const contactController = require('../controllers/contactController');
const { authenticate } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');

const router = express.Router();

// Public route
router.post('/', contactController.sendMessage);

// Admin routes
router.get('/', authenticate, isAdmin, contactController.getMessages);
router.post('/:id/reply', authenticate, isAdmin, contactController.replyMessage);
router.delete('/:id', authenticate, isAdmin, contactController.deleteMessage);

module.exports = router;
