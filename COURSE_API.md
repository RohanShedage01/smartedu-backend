# Course Management API Documentation

## Overview
The Course Management System provides complete CRUD operations for courses, including search, filtering, categorization, and enrollment management.

---

## API Endpoints

### 1. Get All Courses
**Endpoint:** `GET /api/courses`

**Description:** Get all courses with filtering, sorting, and pagination

**Request Parameters (Query):**
```
page:    number (default: 1) - Page number for pagination
limit:   number (default: 10) - Number of courses per page
sort:    string - Sort field (e.g., 'price', 'createdAt', '-price')
fields:  string - Comma-separated fields to include
price:   object - Price range filter {gte, lte, gt, lt}
level:   string - Filter by level (beginner, intermediate, advanced)
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Courses retrieved successfully",
  "statusCode": 200,
  "data": {
    "total": 25,
    "count": 10,
    "courses": [
      {
        "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
        "title": "React Basics",
        "description": "Learn React from scratch",
        "category": "Web Development",
        "instructor": {
          "_id": "instructor_id",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "price": 99.99,
        "level": "beginner",
        "duration": 120,
        "thumbnail": "thumbnail_url",
        "enrolledStudents": 45,
        "rating": 4.5,
        "isPublished": true,
        "createdAt": "2024-05-30T10:30:00.000Z"
      }
    ]
  }
}
```

---

### 2. Get Course by ID
**Endpoint:** `GET /api/courses/:id`

**Description:** Get detailed information about a specific course

**URL Parameters:**
```
id: string - Course ID (MongoDB ObjectId)
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Course retrieved successfully",
  "statusCode": 200,
  "data": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "React Basics",
    "description": "Learn React from scratch",
    "category": "Web Development",
    "instructor": {
      "_id": "instructor_id",
      "name": "John Doe",
      "email": "john@example.com",
      "profilePicture": "profile_url"
    },
    "price": 99.99,
    "level": "beginner",
    "duration": 120,
    "thumbnail": "thumbnail_url",
    "modules": [
      {
        "title": "Module 1: Introduction",
        "description": "Introduction to React",
        "lessons": [
          {
            "title": "What is React?",
            "content": "Lesson content",
            "videoUrl": "video_url",
            "duration": 15,
            "order": 1
          }
        ]
      }
    ],
    "enrolledStudents": [
      {
        "_id": "student_id",
        "name": "Jane Smith",
        "email": "jane@example.com",
        "profilePicture": "profile_url"
      }
    ],
    "rating": 4.5,
    "isPublished": true,
    "createdAt": "2024-05-30T10:30:00.000Z",
    "updatedAt": "2024-05-30T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Course not found",
  "statusCode": 404
}
```

---

### 3. Create Course
**Endpoint:** `POST /api/courses`

**Description:** Create a new course (Instructor/Admin only)

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "React Basics",
  "description": "Learn React from scratch with practical examples",
  "category": "Web Development",
  "price": 99.99,
  "level": "beginner",
  "duration": 120
}
```

**Validation Rules:**
- `title`: Required, non-empty string
- `description`: Required, non-empty string
- `category`: Required, non-empty string
- `price`: Required, non-negative number
- `level`: Required, one of: beginner, intermediate, advanced
- `duration`: Required, non-negative number (in minutes)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Course created successfully",
  "statusCode": 201,
  "data": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "React Basics",
    "description": "Learn React from scratch",
    "category": "Web Development",
    "instructor": {
      "_id": "instructor_id",
      "name": "John Doe",
      "email": "john@example.com",
      "profilePicture": "profile_url"
    },
    "price": 99.99,
    "level": "beginner",
    "duration": 120,
    "modules": [],
    "enrolledStudents": [],
    "rating": 0,
    "isPublished": false,
    "createdAt": "2024-05-30T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation errors",
  "statusCode": 400,
  "data": [
    {
      "msg": "Course title is required",
      "param": "title"
    }
  ]
}
```

---

### 4. Update Course
**Endpoint:** `PUT /api/courses/:id`

**Description:** Update course details (Instructor who created it or Admin)

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**URL Parameters:**
```
id: string - Course ID
```

**Request Body (all optional):**
```json
{
  "title": "Advanced React",
  "description": "Learn advanced React concepts",
  "category": "Web Development",
  "price": 149.99,
  "level": "advanced",
  "duration": 180,
  "thumbnail": "thumbnail_url",
  "isPublished": true
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Course updated successfully",
  "statusCode": 200,
  "data": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "title": "Advanced React",
    "description": "Learn advanced React concepts",
    "category": "Web Development",
    "price": 149.99,
    "level": "advanced",
    "duration": 180,
    "isPublished": true,
    "updatedAt": "2024-05-30T11:45:00.000Z"
  }
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to update this course",
  "statusCode": 403
}
```

---

### 5. Delete Course
**Endpoint:** `DELETE /api/courses/:id`

**Description:** Delete a course (Instructor who created it or Admin only)

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**URL Parameters:**
```
id: string - Course ID
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Course deleted successfully",
  "statusCode": 200
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to delete this course",
  "statusCode": 403
}
```

---

### 6. Search Courses
**Endpoint:** `GET /api/courses/search`

**Description:** Search courses by keyword, category, level, and price

**Request Parameters (Query):**
```
keyword:    string - Search in title and description
category:   string - Filter by category
level:      string - Filter by level (beginner, intermediate, advanced)
minPrice:   number - Minimum price filter
maxPrice:   number - Maximum price filter
sortBy:     string - Sort option (price_asc, price_desc, rating, newest)
```

**Example Request:**
```
GET /api/courses/search?keyword=React&category=Web Development&level=beginner&sortBy=price_asc
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Search results retrieved",
  "statusCode": 200,
  "data": {
    "count": 5,
    "courses": [
      {
        "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
        "title": "React Basics",
        "description": "Learn React from scratch",
        "category": "Web Development",
        "price": 79.99,
        "level": "beginner",
        "rating": 4.5,
        "instructor": {
          "name": "John Doe",
          "email": "john@example.com"
        }
      }
    ]
  }
}
```

---

### 7. Get Courses by Category
**Endpoint:** `GET /api/courses/category/:category`

**Description:** Get all courses in a specific category

**URL Parameters:**
```
category: string - Category name
```

**Request Parameters (Query):**
```
page:  number (default: 1) - Page number
limit: number (default: 10) - Items per page
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Courses by category retrieved",
  "statusCode": 200,
  "data": {
    "category": "Web Development",
    "total": 15,
    "page": 1,
    "limit": 10,
    "count": 10,
    "courses": [...]
  }
}
```

---

### 8. Get All Categories
**Endpoint:** `GET /api/courses/categories/list`

**Description:** Get list of all available course categories

**Success Response (200):**
```json
{
  "success": true,
  "message": "Categories retrieved",
  "statusCode": 200,
  "data": {
    "count": 8,
    "categories": [
      "AI & Machine Learning",
      "Mobile Development",
      "Web Development",
      "Data Science",
      "Cybersecurity",
      "Cloud Computing",
      "DevOps",
      "Design"
    ]
  }
}
```

---

### 9. Get Courses by Instructor
**Endpoint:** `GET /api/courses/instructor/:instructorId`

**Description:** Get all courses created by a specific instructor

**URL Parameters:**
```
instructorId: string - Instructor's user ID
```

**Request Parameters (Query):**
```
page:  number (default: 1) - Page number
limit: number (default: 10) - Items per page
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Instructor courses retrieved",
  "statusCode": 200,
  "data": {
    "instructorId": "instructor_id",
    "total": 5,
    "page": 1,
    "limit": 10,
    "count": 5,
    "courses": [...]
  }
}
```

---

### 10. Enroll in Course
**Endpoint:** `POST /api/courses/:id/enroll`

**Description:** Enroll authenticated user in a course

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**URL Parameters:**
```
id: string - Course ID
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Enrolled successfully",
  "statusCode": 200,
  "data": {
    "course": {
      "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "title": "React Basics",
      "instructor": {...}
    },
    "message": "You have been enrolled in this course"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Already enrolled in this course",
  "statusCode": 400
}
```

---

### 11. Unenroll from Course
**Endpoint:** `POST /api/courses/:id/unenroll`

**Description:** Unenroll authenticated user from a course

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**URL Parameters:**
```
id: string - Course ID
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Unenrolled successfully",
  "statusCode": 200,
  "data": {
    "message": "You have been unenrolled from this course"
  }
}
```

---

## Course Levels
```
- beginner       - For users with no prior knowledge
- intermediate   - For users with basic understanding
- advanced       - For experienced users
```

## Common Course Categories
```
- Web Development
- Mobile Development
- AI & Machine Learning
- Data Science
- Cybersecurity
- Cloud Computing
- DevOps
- Design
- Business
- Marketing
- Other
```

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Validation error or invalid input |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Not authorized to perform this action |
| 404 | Not Found | Course not found |
| 500 | Server Error | Internal server error |

---

## Filtering Examples

### Filter by Price Range
```
GET /api/courses?price[gte]=50&price[lte]=200
```

### Filter by Level
```
GET /api/courses?level=intermediate
```

### Sorting Examples
```
GET /api/courses?sort=price         (ascending)
GET /api/courses?sort=-price        (descending)
GET /api/courses?sort=createdAt     (by creation date)
```

### Pagination Examples
```
GET /api/courses?page=2&limit=20
GET /api/courses?page=1&limit=50
```

---

## Search Examples

### Search by Keyword
```
GET /api/courses/search?keyword=React
```

### Search with Multiple Filters
```
GET /api/courses/search?keyword=React&category=Web Development&level=beginner&sortBy=price_asc
```

### Search by Price Range
```
GET /api/courses/search?minPrice=50&maxPrice=150
```

### Search with Sorting
```
GET /api/courses/search?keyword=Python&sortBy=rating
GET /api/courses/search?category=Data Science&sortBy=price_desc
```

---

## Course Schema

```javascript
{
  _id: ObjectId,
  title: String (required, unique),
  description: String (required),
  category: String (required),
  instructor: ObjectId (User, required),
  price: Number (default: 0, min: 0),
  thumbnail: String,
  level: String (enum: beginner, intermediate, advanced),
  duration: Number (in minutes),
  modules: [{
    title: String,
    description: String,
    lessons: [{
      title: String,
      content: String,
      videoUrl: String,
      duration: Number,
      order: Number
    }]
  }],
  enrolledStudents: [ObjectId],
  rating: Number (0-5),
  isPublished: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

---

## Testing with cURL

### Get All Courses
```bash
curl -X GET http://localhost:5000/api/courses \
  -H "Content-Type: application/json"
```

### Search Courses
```bash
curl -X GET "http://localhost:5000/api/courses/search?keyword=React&category=Web Development" \
  -H "Content-Type: application/json"
```

### Create Course
```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Basics",
    "description": "Learn React from scratch",
    "category": "Web Development",
    "price": 99.99,
    "level": "beginner",
    "duration": 120
  }'
```

### Update Course
```bash
curl -X PUT http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0 \
  -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 149.99,
    "isPublished": true
  }'
```

### Delete Course
```bash
curl -X DELETE http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0 \
  -H "Authorization: Bearer <jwt_token>"
```

### Enroll in Course
```bash
curl -X POST http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/enroll \
  -H "Authorization: Bearer <jwt_token>"
```

### Get Courses by Category
```bash
curl -X GET "http://localhost:5000/api/courses/category/Web Development" \
  -H "Content-Type: application/json"
```

### Get All Categories
```bash
curl -X GET http://localhost:5000/api/courses/categories/list \
  -H "Content-Type: application/json"
```

---

## Response Format

All API responses follow a standardized format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation description",
  "statusCode": 200,
  "data": { /* Response data */ }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400,
  "data": null
}
```
