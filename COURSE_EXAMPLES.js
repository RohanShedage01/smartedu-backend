/**
 * SmartEdu Course Management - Complete Flow & Examples
 * 
 * Visual diagrams and working examples for the course system
 */

// ============================================
// COURSE MANAGEMENT FLOW DIAGRAMS
// ============================================

/*

1. COURSE CREATION FLOW
═════════════════════════════════════════════

┌─────────────────┐
│   Instructor    │
└────────┬────────┘
         │ POST /api/courses
         │ {title, description, category, price, level, duration}
         ▼
┌──────────────────────────┐
│  Express Router          │
│  - Validate input        │
│  - Check authentication  │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Course Controller       │
│  - Validate fields       │
│  - Check instructor      │
│  - Create course object  │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  MongoDB Database        │
│  - Save course data      │
│  - Generate course ID    │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  API Response            │
│  - Course data           │
│  - New course ID         │
│  - Status: 201           │
└────────┬─────────────────┘
         │
         ▼
┌─────────────────┐
│   Instructor    │
│ Course created! │
└─────────────────┘


2. COURSE SEARCH & FILTER FLOW
═════════════════════════════════════════════

┌──────────────┐
│  User/Client │
└────────┬─────┘
         │ GET /api/courses/search
         │ ?keyword=React&category=Web Dev&level=beginner
         │ &sortBy=price_asc
         ▼
┌──────────────────────────┐
│  Express Router          │
│  - Parse query params    │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Course Controller       │
│  - Build filter query    │
│  - Build sort options    │
│  - Execute search        │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  MongoDB Query Engine    │
│  - $or for keywords      │
│  - $regex for text match │
│  - $gte, $lte for price  │
│  - .sort() for ordering  │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Return Results          │
│  - Matching courses      │
│  - Total count           │
│  - Sorted order          │
└────────┬─────────────────┘
         │
         ▼
┌──────────────┐
│  User/Client │
│ Display list │
└──────────────┘


3. ENROLLMENT FLOW
═════════════════════════════════════════════

┌─────────────┐
│   Student   │
└──────┬──────┘
       │ POST /api/courses/:id/enroll
       │ Authorization: Bearer <token>
       ▼
┌──────────────────────────┐
│  Auth Middleware         │
│  - Verify JWT token      │
│  - Extract student ID    │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│  Course Controller       │
│  1. Find course          │
│  2. Check if enrolled    │
│  3. Add student to list  │
│  4. Save course          │
│  5. Update user courses  │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│  MongoDB Transactions    │
│  - Course update         │
│  - User update           │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────┐
│  Response                │
│  - Enrollment confirmed  │
│  - Course details        │
│  - Status: 200           │
└──────┬───────────────────┘
       │
       ▼
┌─────────────┐
│   Student   │
│  Enrolled!  │
└─────────────┘


4. COURSE UPDATE FLOW
═════════════════════════════════════════════

┌────────────────┐
│   Instructor   │
└────────┬───────┘
         │ PUT /api/courses/:id
         │ Authorization: Bearer <token>
         │ {title, price, isPublished}
         ▼
┌──────────────────────────┐
│  Auth Middleware         │
│  - Verify JWT token      │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Course Controller       │
│  1. Find course          │
│  2. Verify ownership     │
│  3. Check permissions    │
└────────┬─────────────────┘
         │
    ┌────┴──────┐
    │            │
    ▼            ▼
  Owner      Not Owner
    │            │
    │     ┌──────────────┐
    │     │ Return 403   │
    │     │ Forbidden    │
    │     └──────────────┘
    │
    ▼
┌──────────────────────────┐
│  Update Fields           │
│  - Check allowed fields  │
│  - Update valid fields   │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Save to Database        │
│  - Update course         │
│  - Track updatedAt       │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Response                │
│  - Updated course        │
│  - Status: 200           │
└────────┬─────────────────┘
         │
         ▼
┌────────────────┐
│   Instructor   │
│ Course Updated │
└────────────────┘

*/

// ============================================
// COMPLETE WORKING EXAMPLES
// ============================================

// ─────────────────────────────────────────
// Example 1: Create Course
// ─────────────────────────────────────────

const createCourseExample = {
  description: "Create a new course as instructor",
  
  request: {
    method: "POST",
    url: "http://localhost:5000/api/courses",
    headers: {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs...",
      "Content-Type": "application/json"
    },
    body: {
      title: "Advanced React Development",
      description: "Master React with hooks, context, performance optimization",
      category: "Web Development",
      price: 149.99,
      level: "advanced",
      duration: 240
    }
  },
  
  successResponse: {
    status: 201,
    body: {
      success: true,
      message: "Course created successfully",
      statusCode: 201,
      data: {
        _id: "64f5a1b2c3d4e5f6g7h8i9j0",
        title: "Advanced React Development",
        description: "Master React with hooks, context, performance optimization",
        category: "Web Development",
        instructor: {
          _id: "instructor_id",
          name: "John Doe",
          email: "john@example.com"
        },
        price: 149.99,
        level: "advanced",
        duration: 240,
        thumbnail: null,
        modules: [],
        enrolledStudents: [],
        rating: 0,
        isPublished: false,
        createdAt: "2024-05-30T10:30:00.000Z",
        updatedAt: "2024-05-30T10:30:00.000Z"
      }
    }
  },
  
  errorResponse: {
    status: 400,
    body: {
      success: false,
      message: "Validation errors",
      statusCode: 400,
      data: [{ msg: "Course title is required", param: "title" }]
    }
  }
};

// ─────────────────────────────────────────
// Example 2: Search Courses
// ─────────────────────────────────────────

const searchCoursesExample = {
  description: "Search for courses with multiple filters",
  
  request: {
    method: "GET",
    url: "http://localhost:5000/api/courses/search?keyword=React&category=Web Development&level=beginner&sortBy=price_asc",
    headers: {
      "Content-Type": "application/json"
    }
  },
  
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Search results retrieved",
      statusCode: 200,
      data: {
        count: 3,
        courses: [
          {
            _id: "64f5a1b2c3d4e5f6g7h8i9j0",
            title: "React Basics",
            description: "Learn React from scratch",
            category: "Web Development",
            price: 79.99,
            level: "beginner",
            rating: 4.5,
            enrolledStudents: 120,
            instructor: {
              _id: "instructor_id",
              name: "John Doe",
              email: "john@example.com"
            }
          },
          {
            _id: "64f5a1b2c3d4e5f6g7h8i9j1",
            title: "React & Redux",
            description: "Master React with Redux",
            category: "Web Development",
            price: 99.99,
            level: "beginner",
            rating: 4.7,
            enrolledStudents: 85,
            instructor: {
              name: "Jane Smith"
            }
          },
          {
            _id: "64f5a1b2c3d4e5f6g7h8i9j2",
            title: "React for Beginners",
            description: "Introduction to React",
            category: "Web Development",
            price: 69.99,
            level: "beginner",
            rating: 4.3,
            enrolledStudents: 200,
            instructor: {
              name: "Mike Johnson"
            }
          }
        ]
      }
    }
  }
};

// ─────────────────────────────────────────
// Example 3: Get All Categories
// ─────────────────────────────────────────

const getCategoriesExample = {
  description: "Get list of all available categories",
  
  request: {
    method: "GET",
    url: "http://localhost:5000/api/courses/categories/list",
    headers: {
      "Content-Type": "application/json"
    }
  },
  
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Categories retrieved",
      statusCode: 200,
      data: {
        count: 8,
        categories: [
          "AI & Machine Learning",
          "Cloud Computing",
          "Cybersecurity",
          "Data Science",
          "Design",
          "DevOps",
          "Mobile Development",
          "Web Development"
        ]
      }
    }
  }
};

// ─────────────────────────────────────────
// Example 4: Update Course
// ─────────────────────────────────────────

const updateCourseExample = {
  description: "Update course details (instructor/admin only)",
  
  request: {
    method: "PUT",
    url: "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0",
    headers: {
      "Authorization": "Bearer <jwt_token>",
      "Content-Type": "application/json"
    },
    body: {
      title: "Professional React Development",
      price: 199.99,
      isPublished: true
    }
  },
  
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Course updated successfully",
      statusCode: 200,
      data: {
        _id: "64f5a1b2c3d4e5f6g7h8i9j0",
        title: "Professional React Development",
        price: 199.99,
        isPublished: true,
        updatedAt: "2024-05-30T11:45:00.000Z"
      }
    }
  },
  
  unauthorizedResponse: {
    status: 403,
    body: {
      success: false,
      message: "Not authorized to update this course",
      statusCode: 403
    }
  }
};

// ─────────────────────────────────────────
// Example 5: Enroll in Course
// ─────────────────────────────────────────

const enrollCourseExample = {
  description: "Student enrolls in a course",
  
  request: {
    method: "POST",
    url: "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/enroll",
    headers: {
      "Authorization": "Bearer <jwt_student_token>"
    }
  },
  
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Enrolled successfully",
      statusCode: 200,
      data: {
        course: {
          _id: "64f5a1b2c3d4e5f6g7h8i9j0",
          title: "React Basics",
          category: "Web Development",
          price: 99.99
        },
        message: "You have been enrolled in this course"
      }
    }
  },
  
  errorResponse: {
    status: 400,
    body: {
      success: false,
      message: "Already enrolled in this course",
      statusCode: 400
    }
  }
};

// ─────────────────────────────────────────
// Example 6: Unenroll from Course
// ─────────────────────────────────────────

const unenrollCourseExample = {
  description: "Student unenrolls from a course",
  
  request: {
    method: "POST",
    url: "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/unenroll",
    headers: {
      "Authorization": "Bearer <jwt_student_token>"
    }
  },
  
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Unenrolled successfully",
      statusCode: 200,
      data: {
        message: "You have been unenrolled from this course"
      }
    }
  }
};

// ============================================
// CURL COMMANDS FOR TESTING
// ============================================

const curlExamples = {
  
  getAllCourses: `
curl -X GET "http://localhost:5000/api/courses?page=1&limit=10" \\
  -H "Content-Type: application/json"
  `,
  
  getCourseById: `
curl -X GET "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0" \\
  -H "Content-Type: application/json"
  `,
  
  createCourse: `
curl -X POST "http://localhost:5000/api/courses" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "React Basics",
    "description": "Learn React from scratch",
    "category": "Web Development",
    "price": 99.99,
    "level": "beginner",
    "duration": 120
  }'
  `,
  
  updateCourse: `
curl -X PUT "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "price": 149.99,
    "isPublished": true
  }'
  `,
  
  deleteCourse: `
curl -X DELETE "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
  `,
  
  searchCourses: `
curl -X GET "http://localhost:5000/api/courses/search?keyword=React&category=Web Development&level=beginner&sortBy=price_asc" \\
  -H "Content-Type: application/json"
  `,
  
  getCategories: `
curl -X GET "http://localhost:5000/api/courses/categories/list" \\
  -H "Content-Type: application/json"
  `,
  
  enrollCourse: `
curl -X POST "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/enroll" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
  `,
  
  unenrollCourse: `
curl -X POST "http://localhost:5000/api/courses/64f5a1b2c3d4e5f6g7h8i9j0/unenroll" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
  `
};

// ============================================
// JAVASCRIPT FETCH EXAMPLES
// ============================================

const fetchExamples = {
  
  searchCourses: `
const searchParams = {
  keyword: 'React',
  category: 'Web Development',
  level: 'beginner',
  sortBy: 'price_asc'
};

const queryString = new URLSearchParams(searchParams).toString();
const response = await fetch(
  \`http://localhost:5000/api/courses/search?\${queryString}\`
);
const data = await response.json();
console.log(data);
  `,
  
  createCourse: `
const token = localStorage.getItem('token');
const response = await fetch('http://localhost:5000/api/courses', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${token}\`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'React Basics',
    description: 'Learn React from scratch',
    category: 'Web Development',
    price: 99.99,
    level: 'beginner',
    duration: 120
  })
});
const data = await response.json();
console.log(data);
  `,
  
  enrollCourse: `
const token = localStorage.getItem('token');
const courseId = '64f5a1b2c3d4e5f6g7h8i9j0';
const response = await fetch(
  \`http://localhost:5000/api/courses/\${courseId}/enroll\`,
  {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${token}\`
    }
  }
);
const data = await response.json();
if (data.success) {
  console.log('Enrolled successfully!');
}
  `
};

// ============================================
// SORTING OPTIONS
// ============================================

const sortingOptions = {
  price_asc: "Sort by price: low to high",
  price_desc: "Sort by price: high to low",
  rating: "Sort by rating: highest first",
  newest: "Sort by creation date: newest first"
};

// ============================================
// FILTER COMBINATIONS
// ============================================

const filterCombinations = {
  beginnerWebDev: {
    url: "/api/courses/search?level=beginner&category=Web Development",
    description: "Beginner courses in Web Development"
  },
  
  cheapDataScience: {
    url: "/api/courses/search?category=Data Science&maxPrice=100&sortBy=price_asc",
    description: "Data Science courses under $100 sorted by price"
  },
  
  advancedReact: {
    url: "/api/courses/search?keyword=React&level=advanced",
    description: "Advanced React courses"
  },
  
  midrangeCourses: {
    url: "/api/courses/search?minPrice=50&maxPrice=150",
    description: "Courses between $50-$150"
  },
  
  topRated: {
    url: "/api/courses/search?sortBy=rating",
    description: "Highest rated courses"
  }
};

module.exports = {
  createCourseExample,
  searchCoursesExample,
  getCategoriesExample,
  updateCourseExample,
  enrollCourseExample,
  unenrollCourseExample,
  curlExamples,
  fetchExamples,
  sortingOptions,
  filterCombinations
};
