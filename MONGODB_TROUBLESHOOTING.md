# MongoDB Connection Troubleshooting

## Error: ECONNREFUSED

This error means the connection is being refused. Here are the solutions:

### Solution 1: Whitelist Your IP in MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Log in to your account
3. Go to **Network Access** (left sidebar)
4. Click **Add IP Address**
5. Choose one of:
   - **Add Current IP Address** (your current device)
   - **Allow Access from Anywhere** (0.0.0.0/0) - temporary for development
6. Click **Confirm**
7. Wait 1-2 minutes for changes to apply

### Solution 2: Verify Your Connection String

Your MongoDB URI in `.env` should look like:
```
mongodb+srv://username:password@cluster0.rjhnsac.mongodb.net/smartedu?retryWrites=true&w=majority
```

Required parts:
- `username` - Your MongoDB Atlas user (not email)
- `password` - User password (URL encode special characters)
- `cluster0.rjhnsac.mongodb.net` - Your cluster address
- `smartedu` - Database name
- `?retryWrites=true&w=majority` - Connection parameters

### Solution 3: Get Correct Connection String from Atlas

1. Go to MongoDB Atlas Dashboard
2. Click **Databases** → **Connect** button
3. Choose **Drivers** → **Node.js**
4. Copy the connection string
5. Replace `<password>` and `<dbname>`
6. Update in `.env` MONGODB_URI

### Solution 4: Check Credentials

```bash
# Verify you have the correct username and password
# Go to Database Users in MongoDB Atlas to confirm
# Username is NOT your email address
```

### Solution 5: Temporary Local MongoDB (for development)

If MongoDB Atlas is not working, use local MongoDB:

```bash
# Windows - Install MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# After installation, start MongoDB
mongod

# Update .env
MONGODB_URI=mongodb://localhost:27017/smartedu
```

## Common Errors & Fixes

| Error | Solution |
|-------|----------|
| ECONNREFUSED | Whitelist IP in Network Access |
| authentication failed | Check username/password |
| getaddrinfo ENOTFOUND | Check internet connection |
| Invalid URI | Verify connection string format |
| Database does not exist | MongoDB creates DB automatically on first insert |

## Testing Connection

Run this command to test connection:
```bash
npm start
```

You should see:
```
✓ MongoDB connected: cluster0-shard-00-00.rjhnsac.mongodb.net
```

## Still Having Issues?

1. **Check .env file exists** - `ls -la .env`
2. **Verify MONGODB_URI** - `echo $MONGODB_URI`
3. **Test with curl** - Test if MongoDB service is accessible
4. **Check Network** - Ensure you're not behind a restrictive firewall
5. **Contact MongoDB Support** - https://www.mongodb.com/support

## IP Whitelist for Render Deployment

When deploying to Render, you need to add Render IPs:

1. Go to MongoDB Atlas Network Access
2. Add Render IP ranges:
   - `0.0.0.0/0` (Allow all IPs - temporary)
   - Or add specific Render IPs if known
3. For production, use Environment-specific IPs

## Security Best Practices

⚠ **IMPORTANT**: Never commit `.env` file to Git!

Your `.gitignore` should include:
```
.env
.env.local
.env.*.local
```

Never share your connection string publicly!
