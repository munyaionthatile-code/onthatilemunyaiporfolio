# 🚀 Vercel Deployment Guide

This guide will walk you through deploying your portfolio website to Vercel.

## Prerequisites

- A GitHub account
- Your code pushed to a GitHub repository
- A Vercel account (free tier available at vercel.com)

## Step-by-Step Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com)
   - Create a new repository (e.g., "portfolio")
   - Don't initialize with README (we already have files)

2. **Push Your Code to GitHub**
   ```bash
   # Initialize git (if not already done)
   git init
   
   # Add all files
   git add .
   
   # Commit your changes
   git commit -m "Initial portfolio deployment"
   
   # Add your GitHub repository as remote
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

3. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up or log in (use GitHub login for easier integration)
   - Click "Add New Project"
   - Click "Import Git Repository"
   - Select your portfolio repository

4. **Configure Project**
   - Vercel will auto-detect Vite settings
   - Verify these settings:
     - **Framework Preset:** Vite
     - **Root Directory:** ./
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
     - **Install Command:** `npm install`
   
5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for the build to complete
   - Your site will be live at: `https://your-project-name.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # First deployment
   vercel
   
   # Follow the prompts:
   # - Set up and deploy? Yes
   # - Which scope? Select your account
   # - Link to existing project? No
   # - What's your project's name? (enter name)
   # - In which directory is your code located? ./
   ```

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Custom Domain Setup (Optional)

1. Go to your project in Vercel Dashboard
2. Click on "Settings" → "Domains"
3. Add your custom domain
4. Update your domain's DNS settings as instructed by Vercel
5. Wait for DNS propagation (can take up to 48 hours)

## Environment Variables (If Needed)

If you need to add API keys or other environment variables:

1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Environment Variables"
3. Add your variables:
   - Name: `VARIABLE_NAME`
   - Value: `your_value`
   - Environment: Production, Preview, Development

## Automatic Deployments

Once connected to GitHub, Vercel will automatically:
- Deploy every push to the `main` branch to production
- Create preview deployments for pull requests
- Show deployment status in GitHub

## Monitoring Your Deployment

### Check Build Logs
1. Go to your project in Vercel Dashboard
2. Click on "Deployments"
3. Click on any deployment to view logs

### Common Issues and Solutions

**Issue:** Build fails with "Cannot find module"
- **Solution:** Ensure all dependencies are in `package.json`
- Run `npm install` locally to test

**Issue:** 404 on page refresh
- **Solution:** Already configured in `vercel.json` with rewrites

**Issue:** Styles not loading
- **Solution:** Check that `globals.css` is imported in `main.tsx`

## Updating Your Site

To update your live site:

```bash
# Make your changes
git add .
git commit -m "Update description of changes"
git push origin main
```

Vercel will automatically rebuild and deploy your changes in 2-3 minutes.

## Performance Optimization

Your site is already optimized with:
- ✅ Vite's fast build system
- ✅ Automatic code splitting
- ✅ Minified CSS and JavaScript
- ✅ Optimized images from Unsplash CDN
- ✅ Fast global CDN via Vercel Edge Network

## Project URLs After Deployment

After successful deployment, you'll have:
- **Production URL:** `https://your-project.vercel.app`
- **Custom Domain:** (if configured) `https://yourdomain.com`
- **Preview URLs:** `https://your-project-git-branch.vercel.app`

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

---

## Quick Reference

### Useful Commands

```bash
# Local development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Vercel (if using CLI)
vercel --prod
```

### File Structure for Vercel

```
✅ index.html          (Entry point)
✅ package.json        (Dependencies)
✅ vite.config.ts      (Build config)
✅ vercel.json         (Vercel config)
✅ src/main.tsx        (React entry)
✅ App.tsx             (Main component)
✅ styles/globals.css  (Styles)
```

All files are ready for deployment! 🎉
