#!/bin/bash

# ============================================
# SmartEdu Course Management - API Reference
# ============================================

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║      SmartEdu Backend - Course Management API Reference       ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

echo "✅ IMPLEMENTED ENDPOINTS:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

echo "PUBLIC ENDPOINTS:"
echo "  1. GET /api/courses"
echo "     Get all courses with filtering, sorting, pagination"
echo ""

echo "  2. GET /api/courses/:id"
echo "     Get specific course details"
echo ""

echo "  3. GET /api/courses/search"
echo "     Search courses by keyword, category, level, price"
echo ""

echo "  4. GET /api/courses/category/:category"
echo "     Get courses by specific category"
echo ""

echo "  5. GET /api/courses/categories/list"
echo "     Get all available categories"
echo ""

echo "  6. GET /api/courses/instructor/:instructorId"
echo "     Get all courses by specific instructor"
echo ""

echo "PROTECTED ENDPOINTS (Require JWT Token):"
echo "  7. POST /api/courses"
echo "     Create new course (Instructor/Admin)"
echo ""

echo "  8. PUT /api/courses/:id"
echo "     Update course (Instructor/Admin)"
echo ""

echo "  9. DELETE /api/courses/:id"
echo "     Delete course (Instructor/Admin)"
echo ""

echo "  10. POST /api/courses/:id/enroll"
echo "      Enroll user in course"
echo ""

echo "  11. POST /api/courses/:id/unenroll"
echo "       Unenroll user from course"
echo ""

echo ""
echo "📊 COURSE MANAGEMENT FEATURES:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

echo "✓ ADD COURSE:"
echo "  - Create new course as instructor"
echo "  - Set title, description, category, price, level, duration"
echo "  - Auto-assign instructor from JWT token"
echo "  - Default: unpublished status"
echo ""

echo "✓ UPDATE COURSE:"
echo "  - Update course details"
echo "  - Only instructor who created it or admin can update"
echo "  - Allowed fields: title, description, category, price, level, duration, thumbnail, isPublished"
echo ""

echo "✓ DELETE COURSE:"
echo "  - Delete course permanently"
echo "  - Only instructor who created it or admin can delete"
echo "  - Removes course from all enrolled students"
echo ""

echo "✓ COURSE SEARCH:"
echo "  - Full-text search in title and description"
echo "  - Filter by keyword, category, level, price range"
echo "  - Sort by: price_asc, price_desc, rating, newest"
echo ""

echo "✓ COURSE CATEGORIES:"
echo "  - Browse courses by category"
echo "  - Get list of all available categories"
echo "  - Dynamic category system"
echo ""

echo "✓ ENROLLMENT MANAGEMENT:"
echo "  - Students can enroll in courses"
echo "  - Prevent duplicate enrollment"
echo "  - Unenroll from courses"
echo "  - Track enrolled students"
echo ""

echo "✓ FILTERING & PAGINATION:"
echo "  - Filter by level (beginner, intermediate, advanced)"
echo "  - Filter by price range"
echo "  - Filter by category"
echo "  - Pagination with custom page and limit"
echo "  - Sorting options"
echo ""

echo ""
echo "🔄 REQUEST/RESPONSE EXAMPLES:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

echo "1️⃣  CREATE COURSE"
echo "   POST /api/courses"
echo "   Authorization: Bearer <jwt_token>"
echo ""
echo "   Request Body:"
echo "   {"
echo "     \"title\": \"React Basics\","
echo "     \"description\": \"Learn React fundamentals\","
echo "     \"category\": \"Web Development\","
echo "     \"price\": 99.99,"
echo "     \"level\": \"beginner\","
echo "     \"duration\": 120"
echo "   }"
echo ""
echo "   Response (201):"
echo "   {"
echo "     \"success\": true,"
echo "     \"message\": \"Course created successfully\","
echo "     \"data\": { course object }"
echo "   }"
echo ""

echo "2️⃣  GET ALL COURSES"
echo "   GET /api/courses?page=1&limit=10&sort=-price"
echo ""
echo "   Query Parameters:"
echo "   - page: Page number (default: 1)"
echo "   - limit: Items per page (default: 10)"
echo "   - sort: Sort field (e.g., 'price', '-price')"
echo "   - fields: Specific fields to include"
echo ""

echo "3️⃣  SEARCH COURSES"
echo "   GET /api/courses/search?keyword=React&level=beginner&sortBy=price_asc"
echo ""
echo "   Query Parameters:"
echo "   - keyword: Search in title/description"
echo "   - category: Filter by category"
echo "   - level: Filter by level"
echo "   - minPrice: Minimum price"
echo "   - maxPrice: Maximum price"
echo "   - sortBy: price_asc, price_desc, rating, newest"
echo ""

echo "4️⃣  UPDATE COURSE"
echo "   PUT /api/courses/:id"
echo "   Authorization: Bearer <jwt_token>"
echo ""
echo "   Request Body (all fields optional):"
echo "   {"
echo "     \"title\": \"Advanced React\","
echo "     \"price\": 149.99,"
echo "     \"isPublished\": true"
echo "   }"
echo ""

echo "5️⃣  DELETE COURSE"
echo "   DELETE /api/courses/:id"
echo "   Authorization: Bearer <jwt_token>"
echo ""

echo "6️⃣  ENROLL IN COURSE"
echo "   POST /api/courses/:id/enroll"
echo "   Authorization: Bearer <jwt_token>"
echo ""

echo ""
echo "📋 COURSE DATA STRUCTURE:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  category: String (required),
  instructor: ObjectId (references User),
  price: Number (default: 0),
  level: String ('beginner', 'intermediate', 'advanced'),
  duration: Number (in minutes),
  thumbnail: String,
  modules: Array of module objects,
  enrolledStudents: Array of user IDs,
  rating: Number (0-5),
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}"
echo ""

echo ""
echo "🎯 COMMON FILTER COMBINATIONS:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

echo "Get all beginner courses:"
echo "  /api/courses?level=beginner"
echo ""

echo "Get Web Development courses under $100:"
echo "  /api/courses/search?category=Web Development&maxPrice=100"
echo ""

echo "Get highest rated courses:"
echo "  /api/courses/search?sortBy=rating"
echo ""

echo "Get newest courses in Data Science:"
echo "  /api/courses/category/Data Science?sort=-createdAt"
echo ""

echo "Search React courses sorted by price:"
echo "  /api/courses/search?keyword=React&sortBy=price_asc"
echo ""

echo "Get intermediate/advanced courses between $50-$200:"
echo "  /api/courses/search?level=intermediate&minPrice=50&maxPrice=200"
echo ""

echo ""
echo "⚙️  VALIDATION RULES:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Course Creation Validation:"
echo "  ✓ title: Required, non-empty string"
echo "  ✓ description: Required, non-empty string"
echo "  ✓ category: Required, non-empty string"
echo "  ✓ price: Required, non-negative number"
echo "  ✓ level: Required, one of (beginner, intermediate, advanced)"
echo "  ✓ duration: Required, non-negative number"
echo ""

echo ""
echo "🔐 AUTHORIZATION:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "✓ Create Course: Authenticated user (instructor/admin)"
echo "✓ Update Course: Instructor who created it or admin"
echo "✓ Delete Course: Instructor who created it or admin"
echo "✓ Enroll Course: Authenticated user"
echo "✓ Unenroll Course: Authenticated user"
echo ""

echo ""
echo "❌ ERROR CODES:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "400 - Bad Request"
echo "  - Validation error"
echo "  - Missing required fields"
echo "  - Invalid course ID"
echo "  - Already enrolled"
echo ""

echo "401 - Unauthorized"
echo "  - Missing or invalid JWT token"
echo ""

echo "403 - Forbidden"
echo "  - Not authorized to update/delete course"
echo ""

echo "404 - Not Found"
echo "  - Course not found"
echo "  - User not found"
echo ""

echo "500 - Internal Server Error"
echo "  - Database error"
echo "  - Server error"
echo ""

echo ""
echo "🧪 TESTING TIPS:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "1. Use Postman or cURL to test APIs"
echo "2. Always include Authorization header for protected routes"
echo "3. Test search with various combinations of filters"
echo "4. Test pagination with different page and limit values"
echo "5. Verify sort order is correct"
echo "6. Check error responses for appropriate error codes"
echo "7. Test authorization checks (update/delete by non-owner)"
echo "8. Verify duplicate enrollment prevention"
echo ""

echo ""
echo "📚 FILES REFERENCE:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "✓ controllers/courseController.js  - All course logic"
echo "✓ routes/courseRoutes.js           - All course endpoints"
echo "✓ models/Course.js                 - Course schema"
echo "✓ COURSE_API.md                    - Complete API documentation"
echo "✓ COURSE_TEST.js                   - Test examples"
echo "✓ COURSE_FRONTEND_INTEGRATION.js   - React integration"
echo ""

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║         ✅ Course Management System Implementation Complete    ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
