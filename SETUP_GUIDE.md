# Medicare Setup Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running (or MongoDB Atlas account)
- Cloudinary account for image uploads
- Stripe account for payment processing

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   Copy `.env.sample` to `.env` and fill in your actual values:
   ```bash
   cp .env.sample .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   URL=mongodb://localhost:27017/medicare
   SECRET=your_strong_jwt_secret_key_here
   PORT=5000
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   CLIENT_SITE_URL=http://localhost:3000
   ```

5. **Start the backend server:**
   ```bash
   npm start
   ```

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   Copy `.env.sample` to `.env` and fill in your actual values:
   ```bash
   cp .env.sample .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   REACT_APP_BACKEND_URL=http://localhost:5000
   REACT_APP_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset_name
   REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
   ```

5. **Start the frontend:**
   ```bash
   npm start
   ```

## Cloudinary Setup for Unsigned Uploads

To fix the registration image upload issue:

1. **Go to your Cloudinary Dashboard:** https://cloudinary.com/console

2. **Navigate to Settings:**
   - Click on the gear icon (Settings) in the top right

3. **Go to Upload section:**
   - Click on "Upload" tab
   - Scroll down to "Upload presets"

4. **Create an Unsigned Upload Preset:**
   - Click "Add upload preset"
   - **Important:** Set "Signing Mode" to **"Unsigned"**
   - Give it a name (e.g., `medicare_uploads`)
   - Configure other settings as needed (folder, transformations, etc.)
   - Save the preset

5. **Update your `.env` file:**
   ```env
   REACT_APP_CLOUDINARY_UPLOAD_PRESET=medicare_uploads
   REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
   ```
   (Your cloud name is visible in your Cloudinary dashboard)

## Common Issues and Fixes

### Issue 1: 404 Error on Registration
**Error:** `Failed to load resource: the server responded with a status of 404`

**Solution:** 
- ✅ Fixed by removing trailing slash from backend URL in config
- Make sure backend is running on the correct port
- Verify `REACT_APP_BACKEND_URL` doesn't have trailing slash

### Issue 2: Cloudinary Image Upload Fails
**Error:** Image URL returns 404 or upload fails

**Solutions:**
- Ensure you created an **UNSIGNED** upload preset (not signed)
- Verify your cloud name is correct
- Check that the preset name matches exactly
- Restart your frontend after changing `.env` values

### Issue 3: JSON Parse Error
**Error:** `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON`

**Cause:** Backend returning HTML error page instead of JSON

**Solutions:**
- Make sure backend is running
- Check backend console for errors
- Verify MongoDB is connected
- Check CORS configuration

## Testing the Application

1. **Test Backend:**
   ```bash
   curl http://localhost:5000
   ```
   Should return: "Hello world"

2. **Test Registration:**
   - Open http://localhost:3000/register
   - Fill in all fields
   - Upload an image
   - Submit the form
   - Check browser console for any errors

3. **Test Login:**
   - Navigate to http://localhost:3000/login
   - Use the credentials you registered with
   - Should redirect to home page

## Production Deployment

### Backend (Render.com)
1. Push code to GitHub
2. Create new Web Service on Render
3. Add environment variables in Render dashboard
4. Deploy

### Frontend (Netlify/Vercel)
1. Update `.env` with production backend URL (no trailing slash!)
2. Build the project: `npm run build`
3. Deploy the `build` folder

## Need Help?

Common things to check:
- [ ] Both backend and frontend servers are running
- [ ] MongoDB is connected
- [ ] All `.env` variables are set correctly
- [ ] Cloudinary preset is **unsigned**
- [ ] No trailing slashes in URLs
- [ ] Firewall/antivirus not blocking ports

