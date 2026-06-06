const express = require('express');
const progressController = require('../controllers/progressController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

// All progress routes are protected
router.get('/', authenticate, progressController.getProgress);
router.post('/', authenticate, progressController.updateProgress);
router.post('/complete-lesson', authenticate, progressController.completeLesson);
router.get('/report', authenticate, progressController.getProgressReport);

module.exports = router;
