const express = require('express');
const uploadController = require('../controllers/uploadController');
const { authenticate } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

// Protected routes
router.post('/profile-picture', authenticate, upload.single('file'), uploadController.uploadProfilePicture);
router.post('/file', authenticate, upload.single('file'), uploadController.uploadFile);
router.delete('/:fileId', authenticate, uploadController.deleteFile);

// Admin routes
router.post('/course-material', authenticate, isAdmin, upload.single('file'), uploadController.uploadCourseMaterial);

module.exports = router;
