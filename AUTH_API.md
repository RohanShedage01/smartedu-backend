# Authentication API Documentation

## Overview
The Authentication System provides secure user registration, login, and token-based access control using JWT (JSON Web Tokens).

---

## API Endpoints

### 1. User Registration
**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Validation Rules:**
- `name`: Required, non-empty
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters
- `confirmPassword`: Required, must match password

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "statusCode": 201,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "student"
    }
  }
}
```

**Error Responses:**
- `400 Bad Request`: Validation errors or user already exists
- `500 Internal Server Error`: Server error

---

### 2. User Login
**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and receive JWT token

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `email`: Required, valid email format
- `password`: Required, non-empty

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "statusCode": 200,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "64f5a1b2c3d4e5f6g7h8i9j0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "student",
      "profilePicture": null
    }
  }
}
```

**Error Responses:**
- `400 Bad Request`: Validation errors
- `401 Unauthorized`: Invalid email or password
- `403 Forbidden`: Account deactivated
- `500 Internal Server Error`: Server error

---

### 3. Get User Profile
**Endpoint:** `GET /api/auth/profile`

**Description:** Get authenticated user's profile information

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "statusCode": 200,
  "data": {
    "_id": "64f5a1b2c3d4e5f6g7h8i9j0",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": null,
    "profilePicture": null,
    "bio": null,
    "role": "student",
    "isActive": true,
    "enrolledCourses": [],
    "createdAt": "2024-05-30T10:30:00.000Z",
    "updatedAt": "2024-05-30T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

### 4. Logout
**Endpoint:** `POST /api/auth/logout`

**Description:** Logout user (token invalidation handled on client-side)

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logout successful",
  "statusCode": 200
}
```

**Error Responses:**
- `401 Unauthorized`: Invalid or missing token
- `500 Internal Server Error`: Server error

---

### 5. Refresh Token
**Endpoint:** `POST /api/auth/refresh-token`

**Description:** Get a new JWT token using existing valid token

**Request Headers:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "statusCode": 200,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

## Authentication Flow

### Step 1: Register User
```
POST /api/auth/register
↓
User account created with hashed password
↓
JWT token returned for immediate authentication
```

### Step 2: Login
```
POST /api/auth/login
↓
Credentials verified (email + password)
↓
JWT token returned if valid
```

### Step 3: Access Protected Routes
```
Any protected endpoint request
↓
Send token in Authorization header: "Bearer <token>"
↓
Middleware validates token
↓
Request proceeds or returns 401 error
```

### Step 4: Refresh Token (Optional)
```
POST /api/auth/refresh-token
↓
Old token validated
↓
New token generated
↓
Client updates stored token
```

### Step 5: Logout
```
POST /api/auth/logout
↓
Server acknowledges logout
↓
Client removes token from storage
```

---

## Authorization Header Format

For all protected endpoints, include the JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

**Example:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ
```

---

## Token Details

### JWT Structure
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZjVhMWIyYzNkNGU1ZjZnN2g4aTlqMCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzE3MDc0NjAwLCJleHAiOjE3MTc2Nzk0MDB9.xK9L-qJ3pM2nO8sT5uV6wX7yZ
```

### Token Payload (Example)
```json
{
  "id": "64f5a1b2c3d4e5f6g7h8i9j0",
  "role": "student",
  "iat": 1717074600,
  "exp": 1717679400
}
```

### Token Expiration
- **Default:** 7 days (configurable via `JWT_EXPIRE` in `.env`)
- **After expiration:** Use `/refresh-token` endpoint or login again

---

## User Roles

```
1. Student  - Regular user enrolled in courses
2. Instructor - Can create and teach courses
3. Admin    - Full system access and management
```

---

## Security Features

✅ **Password Hashing:** Passwords are hashed using bcryptjs (10 salt rounds)  
✅ **JWT Tokens:** Secure token-based authentication  
✅ **Email Validation:** Valid email format required  
✅ **Token Expiration:** Automatic token expiration after 7 days  
✅ **Protected Routes:** All sensitive endpoints require authentication  
✅ **Role-based Access:** Admin-only endpoints enforce role checks  
✅ **Error Messages:** Generic messages prevent user enumeration  
✅ **Account Status:** Inactive accounts cannot login  

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Profile
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <jwt_token>"
```

### Logout
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer <jwt_token>"
```

### Refresh Token
```bash
curl -X POST http://localhost:5000/api/auth/refresh-token \
  -H "Authorization: Bearer <jwt_token>"
```

---

## Environment Variables

Add these to your `.env` file:

```
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

---

## Response Format

All API responses follow a standardized format:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "statusCode": 200,
  "data": { /* Response data */ }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400,
  "data": null
}
```

---

## Common Errors

| Error | Status | Description |
|-------|--------|-------------|
| Invalid Credentials | 401 | Email or password is incorrect |
| User Not Found | 404 | User account does not exist |
| Invalid Token | 401 | JWT token is invalid or expired |
| Account Deactivated | 403 | User account is inactive |
| Validation Error | 400 | Missing or invalid required fields |
| User Exists | 400 | Email already registered |
| Password Mismatch | 400 | Passwords do not match |

