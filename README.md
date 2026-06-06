# SmartEdu Backend

Backend API for the SmartEdu learning platform built with Node.js and Express.

## Features

- User authentication and authorization
- Course management
- Student progress tracking
- Admin panel functionality
- Notifications system
- Contact form handling
- File upload management
- Role-based access control

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd smartedu-backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables (see `.env.example`)

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Routes

- `/api/auth` - Authentication endpoints
- `/api/users` - User management
- `/api/courses` - Course management
- `/api/admin` - Admin operations
- `/api/progress` - Student progress tracking
- `/api/notifications` - Notifications
- `/api/contact` - Contact form
- `/api/upload` - File uploads

## Project Structure

```
smartedu-backend/
├── config/          # Database configuration
├── controllers/     # Business logic
├── middleware/      # Custom middleware
├── models/          # Database schemas
├── routes/          # API routes
├── utils/           # Utility functions
├── uploads/         # File uploads directory
└── server.js        # Entry point
```

## License

ISC
