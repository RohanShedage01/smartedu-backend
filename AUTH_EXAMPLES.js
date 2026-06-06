/**
 * SmartEdu Authentication System - Complete Flow & Examples
 * 
 * This file contains visual diagrams and complete working examples
 * for the authentication system
 */

// ============================================
// AUTHENTICATION FLOW DIAGRAM
// ============================================

/*

1. REGISTRATION FLOW
═════════════════════════════════════════════

┌─────────────┐
│   Client    │
└──────┬──────┘
       │ POST /api/auth/register
       │ {name, email, password}
       ▼
┌──────────────────────┐
│  Express Router      │
│  - Validation        │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Auth Controller     │
│  - Check duplicates  │
│  - Hash password     │
│  - Create user       │
│  - Generate token    │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  MongoDB             │
│  - Save user data    │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Response            │
│  - JWT Token         │
│  - User Data         │
└──────┬───────────────┘
       │
       ▼
┌─────────────┐
│   Client    │
│  Stores JWT │
└─────────────┘


2. LOGIN FLOW
═════════════════════════════════════════════

┌─────────────┐
│   Client    │
└──────┬──────┘
       │ POST /api/auth/login
       │ {email, password}
       ▼
┌──────────────────────┐
│  Express Router      │
│  - Validation        │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Auth Controller     │
│  - Find user         │
│  - Compare password  │
│  - Generate token    │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  MongoDB             │
│  - Fetch user data   │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Response            │
│  - JWT Token         │
│  - User Data         │
└──────┬───────────────┘
       │
       ▼
┌─────────────┐
│   Client    │
│  Stores JWT │
└─────────────┘


3. PROTECTED ROUTE FLOW
═════════════════════════════════════════════

┌─────────────┐
│   Client    │
└──────┬──────┘
       │ GET /api/auth/profile
       │ Header: Authorization: Bearer JWT
       ▼
┌──────────────────────┐
│  Auth Middleware     │
│  - Extract token     │
│  - Verify JWT        │
│  - Extract user ID   │
└──────┬───────────────┘
       │
   ┌───┴────────────┐
   │                │
   ▼ (Valid)        ▼ (Invalid)
┌──────────┐    ┌─────────────┐
│Continue  │    │Return 401   │
└────┬─────┘    └─────────────┘
     │
     ▼
┌──────────────────────┐
│  Auth Controller     │
│  - Fetch user data   │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  MongoDB             │
│  - Get user profile  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Response            │
│  - User Profile Data │
└──────┬───────────────┘
       │
       ▼
┌─────────────┐
│   Client    │
│  Use data   │
└─────────────┘

*/

// ============================================
// COMPLETE WORKING EXAMPLES
// ============================================

// ─────────────────────────────────────────
// Example 1: User Registration
// ─────────────────────────────────────────

const registrationExample = {
  description: "Register a new user",
  
  // Request
  request: {
    method: "POST",
    url: "http://localhost:5000/api/auth/register",
    headers: {
      "Content-Type": "application/json"
    },
    body: {
      name: "John Doe",
      email: "john@example.com",
      password: "SecurePass123",
      confirmPassword: "SecurePass123"
    }
  },
  
  // Success Response (Status: 201)
  successResponse: {
    status: 201,
    body: {
      success: true,
      message: "User registered successfully",
      statusCode: 201,
      data: {
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ",
        user: {
          id: "64f5a1b2c3d4e5f6g7h8i9j0",
          name: "John Doe",
          email: "john@example.com",
          role: "student"
        }
      }
    }
  },
  
  // Error Response (Status: 400)
  errorResponse: {
    status: 400,
    body: {
      success: false,
      message: "User already exists with this email",
      statusCode: 400
    }
  }
};

// ─────────────────────────────────────────
// Example 2: User Login
// ─────────────────────────────────────────

const loginExample = {
  description: "Authenticate user and get JWT token",
  
  // Request
  request: {
    method: "POST",
    url: "http://localhost:5000/api/auth/login",
    headers: {
      "Content-Type": "application/json"
    },
    body: {
      email: "john@example.com",
      password: "SecurePass123"
    }
  },
  
  // Success Response (Status: 200)
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Login successful",
      statusCode: 200,
      data: {
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ",
        user: {
          id: "64f5a1b2c3d4e5f6g7h8i9j0",
          name: "John Doe",
          email: "john@example.com",
          role: "student",
          profilePicture: null
        }
      }
    }
  },
  
  // Error Response - Invalid Credentials (Status: 401)
  errorResponse: {
    status: 401,
    body: {
      success: false,
      message: "Invalid email or password",
      statusCode: 401
    }
  },
  
  // Error Response - Account Deactivated (Status: 403)
  deactivatedResponse: {
    status: 403,
    body: {
      success: false,
      message: "Your account has been deactivated",
      statusCode: 403
    }
  }
};

// ─────────────────────────────────────────
// Example 3: Get User Profile
// ─────────────────────────────────────────

const profileExample = {
  description: "Get authenticated user's profile",
  
  // Request
  request: {
    method: "GET",
    url: "http://localhost:5000/api/auth/profile",
    headers: {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ"
    }
  },
  
  // Success Response (Status: 200)
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Profile retrieved successfully",
      statusCode: 200,
      data: {
        _id: "64f5a1b2c3d4e5f6g7h8i9j0",
        name: "John Doe",
        email: "john@example.com",
        phone: null,
        profilePicture: null,
        bio: null,
        role: "student",
        isActive: true,
        enrolledCourses: [],
        createdAt: "2024-05-30T10:30:00.000Z",
        updatedAt: "2024-05-30T10:30:00.000Z"
      }
    }
  },
  
  // Error Response - Missing Token (Status: 401)
  noTokenResponse: {
    status: 401,
    body: {
      success: false,
      message: "No token provided, authorization denied",
      statusCode: 401
    }
  },
  
  // Error Response - Invalid Token (Status: 401)
  invalidTokenResponse: {
    status: 401,
    body: {
      success: false,
      message: "Invalid token, authorization denied",
      statusCode: 401
    }
  }
};

// ─────────────────────────────────────────
// Example 4: Logout
// ─────────────────────────────────────────

const logoutExample = {
  description: "Logout user (token invalidation on client-side)",
  
  // Request
  request: {
    method: "POST",
    url: "http://localhost:5000/api/auth/logout",
    headers: {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ"
    }
  },
  
  // Success Response (Status: 200)
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Logout successful",
      statusCode: 200
    }
  },
  
  // Note: Client should remove token from localStorage/sessionStorage
  clientAction: "localStorage.removeItem('token'); localStorage.removeItem('user');"
};

// ─────────────────────────────────────────
// Example 5: Refresh Token
// ─────────────────────────────────────────

const refreshTokenExample = {
  description: "Get a new JWT token",
  
  // Request
  request: {
    method: "POST",
    url: "http://localhost:5000/api/auth/refresh-token",
    headers: {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ"
    }
  },
  
  // Success Response (Status: 200)
  successResponse: {
    status: 200,
    body: {
      success: true,
      message: "Token refreshed successfully",
      statusCode: 200,
      data: {
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NzAwLCJleHAiOjE3MTc2Nzk1MDB9.newTokenSignature"
      }
    }
  },
  
  // Note: Client should update token in storage
  clientAction: "localStorage.setItem('token', newToken);"
};

// ============================================
// CURL COMMANDS FOR TESTING
// ============================================

const curlExamples = {
  
  register: `
curl -X POST http://localhost:5000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "confirmPassword": "SecurePass123"
  }'
  `,
  
  login: `
curl -X POST http://localhost:5000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
  `,
  
  profile: `
curl -X GET http://localhost:5000/api/auth/profile \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
  `,
  
  logout: `
curl -X POST http://localhost:5000/api/auth/logout \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
  `,
  
  refreshToken: `
curl -X POST http://localhost:5000/api/auth/refresh-token \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
  `
};

// ============================================
// JAVASCRIPT FETCH EXAMPLES
// ============================================

const fetchExamples = {
  
  register: `
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'SecurePass123',
    confirmPassword: 'SecurePass123'
  })
});
const data = await response.json();
console.log(data);
  `,
  
  login: `
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'SecurePass123'
  })
});
const data = await response.json();
localStorage.setItem('token', data.data.token);
  `,
  
  profile: `
const token = localStorage.getItem('token');
const response = await fetch('http://localhost:5000/api/auth/profile', {
  method: 'GET',
  headers: {
    'Authorization': \`Bearer \${token}\`
  }
});
const data = await response.json();
console.log(data);
  `,
  
  logout: `
const token = localStorage.getItem('token');
await fetch('http://localhost:5000/api/auth/logout', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${token}\`
  }
});
localStorage.removeItem('token');
localStorage.removeItem('user');
  `
};

// ============================================
// VALIDATION RULES
// ============================================

const validationRules = {
  
  register: {
    name: {
      required: true,
      minLength: 1,
      rule: "Non-empty string"
    },
    email: {
      required: true,
      format: "Valid email",
      rule: "Must be a valid email address"
    },
    password: {
      required: true,
      minLength: 6,
      rule: "Minimum 6 characters"
    },
    confirmPassword: {
      required: true,
      mustMatch: "password",
      rule: "Must match password field"
    }
  },
  
  login: {
    email: {
      required: true,
      format: "Valid email",
      rule: "Must be a valid email address"
    },
    password: {
      required: true,
      rule: "Must be non-empty"
    }
  }
};

// ============================================
// ERROR HANDLING REFERENCE
// ============================================

const errorHandling = {
  
  400: {
    description: "Bad Request - Validation Error",
    causes: [
      "Invalid email format",
      "Password too short",
      "Missing required fields",
      "Passwords don't match",
      "User already exists"
    ]
  },
  
  401: {
    description: "Unauthorized",
    causes: [
      "No token provided",
      "Invalid token",
      "Token expired",
      "Invalid credentials"
    ]
  },
  
  403: {
    description: "Forbidden",
    causes: [
      "Account deactivated",
      "Insufficient permissions"
    ]
  },
  
  404: {
    description: "Not Found",
    causes: [
      "User not found"
    ]
  },
  
  500: {
    description: "Internal Server Error",
    causes: [
      "Database error",
      "Server error"
    ]
  }
};

// Export examples
module.exports = {
  registrationExample,
  loginExample,
  profileExample,
  logoutExample,
  refreshTokenExample,
  curlExamples,
  fetchExamples,
  validationRules,
  errorHandling
};
