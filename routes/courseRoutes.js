const express = require('express');
const { body } = require('express-validator');
const courseController = require('../controllers/courseController');
const { authenticate } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');

const router = express.Router();

// ========================
// PUBLIC ROUTES
// ========================

// @route   GET /api/courses
// @desc    Get all courses with filtering, sorting, pagination
// @access  Public
router.get('/', courseController.getAllCourses);

// @route   GET /api/courses/categories/list
// @desc    Get all available categories
// @access  Public
router.get('/categories/list', courseController.getAllCategories);

// @route   GET /api/courses/search
// @desc    Search courses by keyword, category, level, price
// @access  Public
router.get('/search', courseController.searchCourses);

// @route   GET /api/courses/category/:category
// @desc    Get courses by category
// @access  Public
router.get('/category/:category', courseController.getCoursesByCategory);

// @route   GET /api/courses/instructor/:instructorId
// @desc    Get all courses by instructor
// @access  Public
router.get('/instructor/:instructorId', courseController.getCoursesByInstructor);

// @route   GET /api/courses/:id
// @desc    Get a specific course by ID
// @access  Public
router.get('/:id', courseController.getCourseById);

// ========================
// PROTECTED ROUTES
// ========================

// @route   POST /api/courses
// @desc    Create a new course (Instructor/Admin)
// @access  Private
router.post(
  '/',
  authenticate,
  [
    body('title').notEmpty().withMessage('Course title is required').trim(),
    body('description').notEmpty().withMessage('Course description is required').trim(),
    body('category').notEmpty().withMessage('Course category is required').trim(),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('level').isIn(['beginner', 'intermediate', 'advanced']).withMessage('Invalid course level'),
    body('duration').isInt({ min: 0 }).withMessage('Duration must be a non-negative number')
  ],
  courseController.createCourse
);

// @route   PUT /api/courses/:id
// @desc    Update a course
// @access  Private
router.put(
  '/:id',
  authenticate,
  courseController.updateCourse
);

// @route   DELETE /api/courses/:id
// @desc    Delete a course
// @access  Private
router.delete(
  '/:id',
  authenticate,
  courseController.deleteCourse
);

// @route   POST /api/courses/:id/enroll
// @desc    Enroll user in a course
// @access  Private
router.post('/:id/enroll', authenticate, courseController.enrollCourse);

// @route   POST /api/courses/:id/unenroll
// @desc    Unenroll user from a course
// @access  Private
router.post('/:id/unenroll', authenticate, courseController.unenrollCourse);

module.exports = router;
