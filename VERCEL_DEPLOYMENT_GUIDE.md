# 🚀 Vercel Deployment Guide - Step by Step

This guide will help you deploy your Sales Insight Copilot frontend to Vercel with mock data.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:
- ✅ Node.js 16+ installed
- ✅ Git installed
- ✅ GitHub account (free)
- ✅ Vercel account (free - sign up at vercel.com)

---

## 📝 Step 1: Prepare Your Project

### 1.1 Test Local Build

First, make sure your project builds successfully:

```bash
# Install dependencies (if not already done)
npm install

# Test the build locally
npm run build

# Preview the build
npm run preview
```

**Expected Result:** The build should complete without errors and create a `dist` folder.

### 1.2 Verify Mock Data

Your project already uses mock data in:
- `src/mock/` folder (forecast_models.json, business_metrics.json, etc.)
- Mock responses in `src/pages/Overview.jsx` and `src/pages/Analytics.jsx`

✅ **Status:** Your project is already configured to work with mock data!

---

## 📝 Step 2: Create Mock API Handler (Optional but Recommended)

Since your app makes API calls to `/api/ask`, we need to handle these gracefully. The code already has fallback responses, but let's ensure it works perfectly.

**Current Status:** ✅ Your code already has try-catch blocks with fallback responses, so API failures won't break the app.

---

## 📝 Step 3: Initialize Git Repository

If you haven't already:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - Ready for Vercel deployment"
```

---

## 📝 Step 4: Push to GitHub

### 4.1 Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **"New repository"**
3. Name it: `sales-insight-copilot` (or any name you prefer)
4. **Don't** initialize with README (you already have one)
5. Click **"Create repository"**

### 4.2 Push Your Code

GitHub will show you commands. Use these:

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/sales-insight-copilot.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Expected Result:** Your code is now on GitHub!

---

## 📝 Step 5: Deploy to Vercel

### 5.1 Sign Up / Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** (or **"Log In"** if you have an account)
3. Sign up with GitHub (recommended - one-click setup)

### 5.2 Import Project

1. After logging in, click **"Add New..."** → **"Project"**
2. You'll see your GitHub repositories
3. Find `sales-insight-copilot` and click **"Import"**

### 5.3 Configure Project Settings

Vercel will auto-detect your settings. Verify:

- **Framework Preset:** Vite
- **Root Directory:** `./` (leave as default)
- **Build Command:** `npm run build` (should be auto-detected)
- **Output Directory:** `dist` (should be auto-detected)
- **Install Command:** `npm install` (should be auto-detected)

**Click "Deploy"**

### 5.4 Wait for Deployment

Vercel will:
1. Install dependencies
2. Run build command
3. Deploy your site

**Time:** Usually 1-3 minutes

---

## 📝 Step 6: Verify Deployment

### 6.1 Check Build Logs

After deployment, check:
- ✅ Build completed successfully
- ✅ No errors in logs

### 6.2 Test Your Site

1. Click the deployment URL (e.g., `sales-insight-copilot.vercel.app`)
2. Test the app:
   - Upload a file
   - Generate insights
   - Check if agents work
   - Verify charts display

---

## 🎯 Quick Deployment (Alternative Method)

If you have Vercel CLI installed:

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? sales-insight-copilot
# - Directory? ./
# - Override settings? No
```

---

## 🔧 Troubleshooting

### Issue: Build Fails

**Solution:**
```bash
# Test build locally first
npm run build

# Check for errors and fix them
# Common issues:
# - Missing dependencies
# - Syntax errors
# - Import path issues
```

### Issue: API Calls Fail

**Solution:** Your code already handles this with fallback responses. The app will work with mock data even if API calls fail.

### Issue: Routes Not Working

**Solution:** The `vercel.json` file already includes rewrites for React Router. If routes don't work, check:
- `vercel.json` exists in root
- Rewrites are configured correctly

### Issue: Assets Not Loading

**Solution:** Check:
- All assets are in `public/` folder (if any)
- Import paths are correct
- Build output includes all files

---

## 📦 Project Structure for Vercel

Your project structure is already correct:
```
├── src/              # Source files
├── public/           # Static assets (if any)
├── dist/             # Build output (created by npm run build)
├── package.json      # Dependencies and scripts
├── vite.config.js    # Vite configuration
├── vercel.json       # Vercel configuration ✅ (created)
└── README.md         # Documentation
```

---

## 🎉 Success Checklist

After deployment, verify:
- ✅ Site loads without errors
- ✅ File upload works
- ✅ Analytics dashboard displays
- ✅ Agent workflow works
- ✅ Charts render correctly
- ✅ Navigation works (all routes)
- ✅ Mock data displays properly

---

## 🔄 Updating Your Deployment

Every time you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Your changes"
git push
```

Vercel will automatically:
- Detect the push
- Build the new version
- Deploy it

**No manual steps needed!**

---

## 📚 Next Steps

1. **Custom Domain:** Add your own domain in Vercel settings
2. **Environment Variables:** Add any needed env vars in Vercel dashboard
3. **Analytics:** Enable Vercel Analytics for insights
4. **Preview Deployments:** Every PR gets a preview URL automatically

---

## 🆘 Need Help?

- Vercel Docs: https://vercel.com/docs
- Vite Docs: https://vitejs.dev
- Check build logs in Vercel dashboard for errors

---

**Ready to deploy? Start with Step 1!** 🚀
