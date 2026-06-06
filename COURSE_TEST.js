/**
 * Course Management API - Test Examples
 * 
 * This file contains example requests for testing the course APIs
 */

// Test data
const testCourse = {
  title: "Advanced React",
  description: "Learn advanced React concepts including hooks, context, and performance optimization",
  category: "Web Development",
  price: 149.99,
  level: "advanced",
  duration: 240
};

const testCourse2 = {
  title: "Python for Data Science",
  description: "Master Python programming for data science applications",
  category: "Data Science",
  price: 129.99,
  level: "intermediate",
  duration: 200
};

// ============================================
// 1. GET ALL COURSES
// ============================================
// GET http://localhost:5000/api/courses
// GET http://localhost:5000/api/courses?page=1&limit=10
// GET http://localhost:5000/api/courses?sort=-price
// GET http://localhost:5000/api/courses?price[gte]=50&price[lte]=200

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Courses retrieved successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "total": 25,
 *     "count": 10,
 *     "courses": [
 *       {
 *         "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
 *         "title": "React Basics",
 *         "category": "Web Development",
 *         "price": 99.99,
 *         "level": "beginner",
 *         "rating": 4.5,
 *         "instructor": { "name": "John Doe" }
 *       }
 *     ]
 *   }
 * }
 */

// ============================================
// 2. GET COURSE BY ID
// ============================================
// GET http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Course retrieved successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
 *     "title": "React Basics",
 *     "description": "Learn React from scratch",
 *     "category": "Web Development",
 *     "price": 99.99,
 *     "level": "beginner",
 *     "duration": 120,
 *     "enrolledStudents": 45,
 *     "rating": 4.5,
 *     "instructor": { ... },
 *     "modules": [...]
 *   }
 * }
 */

// ============================================
// 3. CREATE COURSE
// ============================================
// POST http://localhost:5000/api/courses
// Authorization: Bearer <jwt_token>
// Content-Type: application/json

const createCourseRequest = {
  title: testCourse.title,
  description: testCourse.description,
  category: testCourse.category,
  price: testCourse.price,
  level: testCourse.level,
  duration: testCourse.duration
};

/**
 * Expected Response (201):
 * {
 *   "success": true,
 *   "message": "Course created successfully",
 *   "statusCode": 201,
 *   "data": {
 *     "_id": "new_course_id",
 *     "title": "Advanced React",
 *     "category": "Web Development",
 *     "price": 149.99,
 *     "level": "advanced",
 *     "duration": 240,
 *     "instructor": { "_id": "instructor_id", "name": "John Doe" },
 *     "modules": [],
 *     "enrolledStudents": [],
 *     "rating": 0,
 *     "isPublished": false,
 *     "createdAt": "2024-05-30T10:30:00.000Z"
 *   }
 * }
 */

// ============================================
// 4. UPDATE COURSE
// ============================================
// PUT http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0
// Authorization: Bearer <jwt_token>
// Content-Type: application/json

const updateCourseRequest = {
  title: "Professional React Development",
  price: 199.99,
  isPublished: true
};

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Course updated successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
 *     "title": "Professional React Development",
 *     "price": 199.99,
 *     "isPublished": true,
 *     "updatedAt": "2024-05-30T11:45:00.000Z"
 *   }
 * }
 */

// ============================================
// 5. DELETE COURSE
// ============================================
// DELETE http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0
// Authorization: Bearer <jwt_token>

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Course deleted successfully",
 *   "statusCode": 200
 * }
 */

// ============================================
// 6. SEARCH COURSES
// ============================================
// GET http://localhost:5000/api/courses/search?keyword=React
// GET http://localhost:5000/api/courses/search?keyword=React&category=Web Development
// GET http://localhost:5000/api/courses/search?category=Web Development&level=beginner
// GET http://localhost:5000/api/courses/search?minPrice=50&maxPrice=150&sortBy=price_asc

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Search results retrieved",
 *   "statusCode": 200,
 *   "data": {
 *     "count": 5,
 *     "courses": [...]
 *   }
 * }
 */

// ============================================
// 7. GET COURSES BY CATEGORY
// ============================================
// GET http://localhost:5000/api/courses/category/Web Development
// GET http://localhost:5000/api/courses/category/Web Development?page=1&limit=10

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Courses by category retrieved",
 *   "statusCode": 200,
 *   "data": {
 *     "category": "Web Development",
 *     "total": 15,
 *     "page": 1,
 *     "count": 10,
 *     "courses": [...]
 *   }
 * }
 */

// ============================================
// 8. GET ALL CATEGORIES
// ============================================
// GET http://localhost:5000/api/courses/categories/list

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Categories retrieved",
 *   "statusCode": 200,
 *   "data": {
 *     "count": 8,
 *     "categories": [
 *       "Web Development",
 *       "Mobile Development",
 *       "Data Science",
 *       "AI & Machine Learning",
 *       "Cybersecurity",
 *       "Cloud Computing",
 *       "DevOps",
 *       "Design"
 *     ]
 *   }
 * }
 */

// ============================================
// 9. GET COURSES BY INSTRUCTOR
// ============================================
// GET http://localhost:5000/api/courses/instructor/64f5a1b2c3d4e5f6g7h8i9j0
// GET http://localhost:5000/api/courses/instructor/64f5a1b2c3d4e5f6g7h8i9j0?page=1&limit=10

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Instructor courses retrieved",
 *   "statusCode": 200,
 *   "data": {
 *     "instructorId": "64f5a1b2c3d4e5f6g7h8i9j0",
 *     "total": 5,
 *     "page": 1,
 *     "count": 5,
 *     "courses": [...]
 *   }
 * }
 */

// ============================================
// 10. ENROLL IN COURSE
// ============================================
// POST http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/enroll
// Authorization: Bearer <jwt_token>

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Enrolled successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "course": { ... },
 *     "message": "You have been enrolled in this course"
 *   }
 * }
 */

// ============================================
// 11. UNENROLL FROM COURSE
// ============================================
// POST http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/unenroll
// Authorization: Bearer <jwt_token>

/**
 * Expected Response (200):
 * {
 *   "success": true,
 *   "message": "Unenrolled successfully",
 *   "statusCode": 200,
 *   "data": {
 *     "message": "You have been unenrolled from this course"
 *   }
 * }
 */

// ============================================
// ERROR SCENARIOS TO TEST
// ============================================

// Test 1: Create course with missing title
const missingTitleRequest = {
  description: "Course description",
  category: "Web Development",
  price: 99.99,
  level: "beginner",
  duration: 120
};
// Expected: 400 - Validation error: Course title is required

// Test 2: Create course with invalid price
const invalidPriceRequest = {
  title: "React Course",
  description: "Description",
  category: "Web Development",
  price: -50, // Invalid
  level: "beginner",
  duration: 120
};
// Expected: 400 - Price must be a non-negative number

// Test 3: Create course with invalid level
const invalidLevelRequest = {
  title: "React Course",
  description: "Description",
  category: "Web Development",
  price: 99.99,
  level: "expert", // Invalid
  duration: 120
};
// Expected: 400 - Invalid course level

// Test 4: Update non-existent course
// PUT http://localhost:5000/api/courses/invalid_id
// Expected: 400 - Invalid course ID

// Test 5: Delete course without authorization
// DELETE http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0
// (Using token of user who didn't create the course)
// Expected: 403 - Not authorized to delete this course

// Test 6: Enroll in non-existent course
// POST http://localhost:5000/api/courses/invalid_id/enroll
// Expected: 404 - Course not found

// Test 7: Enroll twice in same course
// POST http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/enroll (first time)
// POST http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/enroll (second time)
// Expected: 400 - Already enrolled in this course

// Test 8: Unenroll from course not enrolled in
// POST http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/unenroll
// (When not enrolled)
// Expected: 400 - You are not enrolled in this course

// Test 9: Search with invalid price range
// GET http://localhost:5000/api/courses/search?minPrice=abc&maxPrice=xyz
// Expected: Should handle gracefully or return empty results

// Test 10: Get courses with invalid pagination
// GET http://localhost:5000/api/courses?page=abc&limit=xyz
// Expected: Should use default values

// ============================================
// SORTING OPTIONS
// ============================================

const sortingExamples = {
  byPriceAsc: "/api/courses/search?sortBy=price_asc",
  byPriceDesc: "/api/courses/search?sortBy=price_desc",
  byRating: "/api/courses/search?sortBy=rating",
  byNewest: "/api/courses/search?sortBy=newest"
};

// ============================================
// FILTERING COMBINATIONS
// ============================================

const filteringExamples = {
  // Get beginner courses in Web Development
  beginnerWeb: "/api/courses/search?level=beginner&category=Web Development",
  
  // Get courses under $100 sorted by price
  cheapCourses: "/api/courses/search?maxPrice=100&sortBy=price_asc",
  
  // Get advanced React courses
  advancedReact: "/api/courses/search?keyword=React&level=advanced",
  
  // Get Data Science courses between $50-$200
  dataScience: "/api/courses/search?category=Data Science&minPrice=50&maxPrice=200",
  
  // Get highest rated courses
  topRated: "/api/courses/search?sortBy=rating",
  
  // Get newest courses
  newest: "/api/courses/search?sortBy=newest"
};

// ============================================
// PAGINATION EXAMPLES
// ============================================

const paginationExamples = {
  // First page (10 items)
  page1: "/api/courses?page=1&limit=10",
  
  // Second page (10 items)
  page2: "/api/courses?page=2&limit=10",
  
  // Custom limit (20 items per page)
  largePage: "/api/courses?page=1&limit=20",
  
  // Small limit (5 items per page)
  smallPage: "/api/courses?page=1&limit=5"
};

module.exports = {
  testCourse,
  testCourse2,
  createCourseRequest,
  updateCourseRequest,
  missingTitleRequest,
  invalidPriceRequest,
  invalidLevelRequest,
  sortingExamples,
  filteringExamples,
  paginationExamples
};
