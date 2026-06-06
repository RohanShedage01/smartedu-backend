/**
 * Authentication System Test File
 * 
 * This file contains example requests for testing the authentication APIs
 * Import this in Postman or any API testing tool
 */

// Test data
const testUser = {
  name: "Test User",
  email: "testuser@example.com",
  password: "Test123456",
  confirmPassword: "Test123456"
};

const testCredentials = {
  email: "testuser@example.com",
  password: "Test123456"
};

// ============================================
// 1. REGISTER NEW USER
// ============================================
// POST http://localhost:5000/api/auth/register
// Content-Type: application/json

const registerRequest = {
  name: testUser.name,
  email: testUser.email,
  password: testUser.password,
  confirmPassword: testUser.confirmPassword
};

/**
 * Expected Response (201):
 * {
 *   "success": true,
 *   "message": "User registered successfully",
 *   "statusCode": 201,
 *   "data": {
 *     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *     "user": {
 *       "id": "64f5a1b2c3d4e5f6g7h8i9j0",
 *       "name": "Test User",
 *       "email": "testuser@example.com",
 *       "role": "student"
 *     }
 *   }
 * }
 */

// ============================================
// 2. USER LOGIN
// ============================================
// POST http://localhost:5000/api/auth/login
// Content-Type: application/json

const loginRequest = {
  email: testCredentials.email,
  password: testCredentials.password
};

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Login successful",
 *   "statusCode": 200,
 *   "data": {
 *     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *     "user": {
 *       "id": "64f5a1b2c3d4e5f6g7h8i9j0",
 *       "name": "Test User",
 *       "email": "testuser@example.com",
 *       "role": "student",
 *       "profilePicture": null
 *     }
 *   }
 * }
 */

// ============================================
// 3. GET USER PROFILE
// ============================================
// GET http://localhost:5000/api/auth/profile
// Authorization: Bearer <jwt_token>

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Profile retrieved successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
 *     "name": "Test User",
 *     "email": "testuser@example.com",
 *     "phone": null,
 *     "profilePicture": null,
 *     "bio": null,
 *     "role": "student",
 *     "isActive": true,
 *     "enrolledCourses": [],
 *     "createdAt": "2024-05-30T10:30:00.000Z",
 *     "updatedAt": "2024-05-30T10:30:00.000Z"
 *   }
 * }
 */

// ============================================
// 4. LOGOUT
// ============================================
// POST http://localhost:5000/api/auth/logout
// Authorization: Bearer <jwt_token>

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Logout successful",
 *   "statusCode": 200
 * }
 */

// ============================================
// 5. REFRESH TOKEN
// ============================================
// POST http://localhost:5000/api/auth/refresh-token
// Authorization: Bearer <jwt_token>

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Token refreshed successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *   }
 * }
 */

// ============================================
// ERROR SCENARIOS TO TEST
// ============================================

// Test 1: Register with invalid email
const invalidEmailRegister = {
  name: "Test User",
  email: "invalid-email",
  password: "Test123456",
  confirmPassword: "Test123456"
};
// Expected: 400 - Validation error

// Test 2: Register with password mismatch
const passwordMismatchRegister = {
  name: "Test User",
  email: "test2@example.com",
  password: "Test123456",
  confirmPassword: "Different123"
};
// Expected: 400 - Passwords do not match

// Test 3: Login with wrong password
const wrongPasswordLogin = {
  email: "testuser@example.com",
  password: "WrongPassword123"
};
// Expected: 401 - Invalid email or password

// Test 4: Login with non-existent email
const nonExistentLogin = {
  email: "nonexistent@example.com",
  password: "Test123456"
};
// Expected: 401 - Invalid email or password

// Test 5: Access protected route without token
// GET http://localhost:5000/api/auth/profile
// (No Authorization header)
// Expected: 401 - No token provided

// Test 6: Access protected route with invalid token
// GET http://localhost:5000/api/auth/profile
// Authorization: Bearer invalid_token_here
// Expected: 401 - Invalid token

// Test 7: Access protected route with expired token
// (Use token that has passed expiration time)
// Expected: 401 - Token has expired

module.exports = {
  testUser,
  testCredentials,
  registerRequest,
  loginRequest,
  invalidEmailRegister,
  passwordMismatchRegister,
  wrongPasswordLogin,
  nonExistentLogin
};
