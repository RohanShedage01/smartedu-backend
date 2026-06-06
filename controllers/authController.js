const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { sendSuccess, sendError } = require('../utils/sendResponse');
const { validationResult } = require('express-validator');

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
exports.register = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 'Validation errors', 400, errors.array());
    }

    const { name, email, password, confirmPassword } = req.body;

    // Check if passwords match
    if (password !== confirmPassword) {
      return sendError(res, 'Passwords do not match', 400);
    }

    // Check if user already exists
    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      return sendError(res, 'User already exists with this email', 400);
    }

    // Create new user
    user = new User({
      name,
      email: email.toLowerCase(),
      password
    });

    // Save user to database
    await user.save();

    // Generate JWT token
    const token = generateToken(user._id, user.role);

    // Return success response
    sendSuccess(res, 'User registered successfully', {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    }, 201);
  } catch (error) {
    console.error('Register error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
// @access  Public
exports.login = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 'Validation errors', 400, errors.array());
    }

    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return sendError(res, 'Invalid email or password', 401);
    }

    // Check if password matches
    const isPasswordMatch = await user.matchPassword(password);
    if (!isPasswordMatch) {
      return sendError(res, 'Invalid email or password', 401);
    }

    // Check if user is active
    if (!user.isActive) {
      return sendError(res, 'Your account has been deactivated', 403);
    }

    // Generate JWT token
    const token = generateToken(user._id, user.role);

    // Return success response
    sendSuccess(res, 'Login successful', {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePicture: user.profilePicture
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   GET /api/auth/profile
// @desc    Get authenticated user profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return sendError(res, 'User not found', 404);
    }

    sendSuccess(res, 'Profile retrieved successfully', user);
  } catch (error) {
    console.error('Get profile error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   POST /api/auth/logout
// @desc    Logout user (token invalidation on client-side)
// @access  Private
exports.logout = async (req, res) => {
  try {
    // Token is invalidated on client-side by removing it from storage
    sendSuccess(res, 'Logout successful');
  } catch (error) {
    console.error('Logout error:', error);
    sendError(res, error.message, 500);
  }
};

// @route   POST /api/auth/refresh-token
// @desc    Refresh JWT token
// @access  Private
exports.refreshToken = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return sendError(res, 'User not found', 404);
    }

    // Generate new JWT token
    const token = generateToken(user._id, user.role);

    sendSuccess(res, 'Token refreshed successfully', { token });
  } catch (error) {
    console.error('Refresh token error:', error);
    sendError(res, error.message, 500);
  }
};
