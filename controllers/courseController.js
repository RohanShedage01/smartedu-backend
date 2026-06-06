const Course = require('../models/Course');
const User = require('../models/User');
const APIFeatures = require('../utils/apiFeatures');
const { sendSuccess, sendError } = require('../utils/sendResponse');
const { validationResult } = require('express-validator');

// @route   GET /api/courses
// @desc    Get all courses with filtering, sorting, and pagination
// @access  Public
exports.getAllCourses = async (req, res) => {
  try {
    const features = new APIFeatures(Course.find().populate('instructor', 'name email'), req.query)
      .filter()
      .sort()
      .limitFields()
      .paginate();

    const courses = await features.query;
    const total = await Course.countDocuments();

    sendSuccess(res, 'Courses retrieved successfully', {
      total,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error('Get all courses error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   GET /api/courses/:id
// @desc    Get a specific course by ID
// @access  Public
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email profilePicture')
      .populate('enrolledStudents', 'name email profilePicture');

    if (!course) {
      return sendError(res, 'Course not found', 404);
    }

    sendSuccess(res, 'Course retrieved successfully', course);
  } catch (error) {
    console.error('Get course by ID error:', error);
    
    if (error.kind === 'ObjectId') {
      return sendError(res, 'Invalid course ID', 400);
    }
    
    sendError(res, error.message, 500);
  }
};

// @route   POST /api/courses
// @desc    Create a new course (Admin/Instructor only)
// @access  Private
exports.createCourse = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 'Validation errors', 400, errors.array());
    }

    const { title, description, category, price, level, duration } = req.body;

    // Check if instructor exists and is active
    const instructor = await User.findById(req.user.id);
    if (!instructor || !instructor.isActive) {
      return sendError(res, 'Instructor not found or inactive', 404);
    }

    // Create new course
    const course = new Course({
      title,
      description,
      category,
      price,
      level,
      duration,
      instructor: req.user.id,
      modules: [],
      enrolledStudents: []
    });

    // Save course to database
    await course.save();

    // Populate instructor details
    await course.populate('instructor', 'name email profilePicture');

    sendSuccess(res, 'Course created successfully', course, 201);
  } catch (error) {
    console.error('Create course error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   PUT /api/courses/:id
// @desc    Update a course (Admin/Instructor who created it only)
// @access  Private
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return sendError(res, 'Course not found', 404);
    }

    // Check if user is the course instructor or admin
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return sendError(res, 'Not authorized to update this course', 403);
    }

    // Update allowed fields
    const allowedFields = ['title', 'description', 'category', 'price', 'level', 'duration', 'thumbnail', 'isPublished'];
    Object.keys(req.body).forEach(key => {
      if (allowedFields.includes(key)) {
        course[key] = req.body[key];
      }
    });

    // Save updated course
    await course.save();

    await course.populate('instructor', 'name email profilePicture');

    sendSuccess(res, 'Course updated successfully', course);
  } catch (error) {
    console.error('Update course error:', error);
    
    if (error.kind === 'ObjectId') {
      return sendError(res, 'Invalid course ID', 400);
    }
    
    sendError(res, error.message, 500);
  }
};

// @route   DELETE /api/courses/:id
// @desc    Delete a course (Admin/Instructor who created it only)
// @access  Private
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return sendError(res, 'Course not found', 404);
    }

    // Check if user is the course instructor or admin
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return sendError(res, 'Not authorized to delete this course', 403);
    }

    // Delete course
    await Course.findByIdAndDelete(req.params.id);

    sendSuccess(res, 'Course deleted successfully');
  } catch (error) {
    console.error('Delete course error:', error);
    
    if (error.kind === 'ObjectId') {
      return sendError(res, 'Invalid course ID', 400);
    }
    
    sendError(res, error.message, 500);
  }
};

// @route   POST /api/courses/:id/enroll
// @desc    Enroll user in a course
// @access  Private
exports.enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return sendError(res, 'Course not found', 404);
    }

    // Check if user already enrolled
    if (course.enrolledStudents.includes(req.user.id)) {
      return sendError(res, 'Already enrolled in this course', 400);
    }

    // Add student to enrolled list
    course.enrolledStudents.push(req.user.id);
    await course.save();

    // Add course to user's enrolled courses
    await User.findByIdAndUpdate(
      req.user.id,
      { $push: { enrolledCourses: req.params.id } }
    );

    await course.populate('instructor', 'name email profilePicture');

    sendSuccess(res, 'Enrolled successfully', {
      course,
      message: 'You have been enrolled in this course'
    });
  } catch (error) {
    console.error('Enroll course error:', error);
    
    if (error.kind === 'ObjectId') {
      return sendError(res, 'Invalid course ID', 400);
    }
    
    sendError(res, error.message, 500);
  }
};

// @route   GET /api/courses/search
// @desc    Search courses by title, description, or category
// @access  Public
exports.searchCourses = async (req, res) => {
  try {
    const { keyword, category, level, minPrice, maxPrice, sortBy } = req.query;

    // Build search query
    const searchQuery = {};

    if (keyword) {
      searchQuery.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (category) {
      searchQuery.category = { $regex: category, $options: 'i' };
    }

    if (level) {
      searchQuery.level = level;
    }

    if (minPrice || maxPrice) {
      searchQuery.price = {};
      if (minPrice) searchQuery.price.$gte = Number(minPrice);
      if (maxPrice) searchQuery.price.$lte = Number(maxPrice);
    }

    // Execute search
    let query = Course.find(searchQuery).populate('instructor', 'name email profilePicture');

    // Sorting
    if (sortBy === 'price_asc') {
      query = query.sort({ price: 1 });
    } else if (sortBy === 'price_desc') {
      query = query.sort({ price: -1 });
    } else if (sortBy === 'rating') {
      query = query.sort({ rating: -1 });
    } else if (sortBy === 'newest') {
      query = query.sort({ createdAt: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const courses = await query;

    sendSuccess(res, 'Search results retrieved', {
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error('Search courses error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   GET /api/courses/category/:category
// @desc    Get courses by category
// @access  Public
exports.getCoursesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const courses = await Course.find({ category: { $regex: category, $options: 'i' } })
      .populate('instructor', 'name email profilePicture')
      .skip(skip)
      .limit(Number(limit));

    const total = await Course.countDocuments({ category: { $regex: category, $options: 'i' } });

    sendSuccess(res, 'Courses by category retrieved', {
      category,
      total,
      page,
      limit,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error('Get courses by category error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   GET /api/courses/categories/list
// @desc    Get all available categories
// @access  Public
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Course.distinct('category');

    sendSuccess(res, 'Categories retrieved', {
      count: categories.length,
      categories: categories.sort()
    });
  } catch (error) {
    console.error('Get all categories error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   GET /api/courses/instructor/:instructorId
// @desc    Get all courses by a specific instructor
// @access  Public
exports.getCoursesByInstructor = async (req, res) => {
  try {
    const { instructorId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const courses = await Course.find({ instructor: instructorId })
      .populate('instructor', 'name email profilePicture')
      .skip(skip)
      .limit(Number(limit));

    const total = await Course.countDocuments({ instructor: instructorId });

    sendSuccess(res, 'Instructor courses retrieved', {
      instructorId,
      total,
      page,
      limit,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error('Get instructor courses error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   POST /api/courses/:id/unenroll
// @desc    Unenroll user from a course
// @access  Private
exports.unenrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return sendError(res, 'Course not found', 404);
    }

    // Check if user is enrolled
    if (!course.enrolledStudents.includes(req.user.id)) {
      return sendError(res, 'You are not enrolled in this course', 400);
    }

    // Remove student from enrolled list
    course.enrolledStudents = course.enrolledStudents.filter(
      student => student.toString() !== req.user.id
    );
    await course.save();

    // Remove course from user's enrolled courses
    await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { enrolledCourses: req.params.id } }
    );

    sendSuccess(res, 'Unenrolled successfully', {
      message: 'You have been unenrolled from this course'
    });
  } catch (error) {
    console.error('Unenroll course error:', error);
    
    if (error.kind === 'ObjectId') {
      return sendError(res, 'Invalid course ID', 400);
    }
    
    sendError(res, error.message, 500);
  }
};
