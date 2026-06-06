# SmartEdu Backend - Deployment Guide

## Render Deployment

### Prerequisites
- Render account (https://render.com)
- GitHub repository with this code
- MongoDB Atlas cluster (free tier available)

### Step 1: Prepare for Deployment

Ensure your `.env` file has production values (keep it locally, don't commit):

```env
PORT=5000
NODE_ENV=production

# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smartedu

# JWT Secret (use a strong random value)
JWT_SECRET=your_very_secure_jwt_secret_key_here

# Production Frontend URL
FRONTEND_URL=https://your-frontend-domain.vercel.app

# Other configs
JWT_EXPIRE=7d
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### Step 2: Deploy to Render

1. **Connect GitHub Repository**
   - Go to https://render.com
   - Click "New +" → "Web Service"
   - Connect your GitHub account
   - Select your smartedu-backend repository

2. **Configure Build Settings**
   - **Name**: smartedu-backend
   - **Region**: Select closest to your users
   - **Branch**: main (or your default branch)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free (starter tier)

3. **Set Environment Variables**
   Click "Advanced" → Add environment variables:
   
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smartedu
   JWT_SECRET=your_strong_secret_key
   FRONTEND_URL=https://your-frontend-domain.vercel.app
   JWT_EXPIRE=7d
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Render will automatically deploy from your GitHub repository
   - View logs in the Render dashboard

### Step 3: Update Frontend

Update your Axios configuration to use the production backend URL:

```javascript
// Frontend - api.js or axios.config.js
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || 
  (process.env.NODE_ENV === 'production' 
    ? 'https://your-render-domain.onrender.com/api'
    : 'http://localhost:5000/api');

const API = axios.create({
  baseURL: API_BASE_URL
});

export default API;
```

### Step 4: Enable Auto-Deployment

- Render automatically deploys when you push to your main branch
- Monitor deployments in the Render dashboard
- View logs in real-time

### Troubleshooting

**Build Fails**
- Check `npm install` completes successfully
- Verify all dependencies are listed in package.json

**Runtime Errors**
- View logs in Render dashboard
- Check environment variables are set correctly
- Verify MongoDB URI is accessible from Render servers

**CORS Errors**
- Update `FRONTEND_URL` in environment variables
- Ensure frontend makes requests to the correct backend URL

**Connection Timeout**
- Check MongoDB Atlas whitelist includes Render IPs
- Set "0.0.0.0/0" to allow all IPs (then restrict later)

### MongoDB Atlas Setup

1. Create free cluster at https://www.mongodb.com/cloud/atlas
2. Create database user with strong password
3. Whitelist Render IP or use "0.0.0.0/0"
4. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

### Performance Tips

- Use MongoDB indexing for frequently queried fields
- Enable caching headers with Helmet
- Monitor API response times in logs
- Scale up if needed (paid plans available)

### Support

For Render support: https://render.com/docs
For MongoDB support: https://www.mongodb.com/docs/
