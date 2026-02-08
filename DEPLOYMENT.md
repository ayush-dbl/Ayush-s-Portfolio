# Deployment Guide

## Quick Start (Vercel)

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/ayush-tech-portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repo
   - Set environment variable:
     - `DATABASE_URL`: Use **Vercel Postgres** (free tier, 5GB)
       - In Vercel Project Settings → Storage → Create Postgres
       - Copy connection string to `DATABASE_URL`
     - Or use a managed Postgres service (Render, Railway, etc.)
   - Click "Deploy"
   - Vercel runs `npm run build` and starts the app
   - Your site will be live at `https://yourproject.vercel.app`

## Local Testing Before Deploy

```bash
npm run build
npm run start  # Runs the built production server
# Open http://localhost:5000
```

## Database Options

### Option A: Vercel Postgres (Recommended)
- Free tier: 5GB storage, fine for portfolio
- Built into Vercel dashboard
- Set `DATABASE_URL` in Vercel → Project Settings → Environment Variables

### Option B: Railway.app
```bash
railway init
railway add postgres
railway variables DATABASE_URL  # Copy this value
# Add to Vercel as DATABASE_URL env var
```

### Option C: Render.com
- Create PostgreSQL instance
- Copy connection string
- Add to Vercel as `DATABASE_URL`

## After Deployment

1. **Run database migrations** (optional, seedData runs on startup):
   ```bash
   # In Vercel Postgres console or via psql:
   # The schema is auto-created when the app starts
   ```

2. **Test the API**:
   ```bash
   curl https://yourproject.vercel.app/api/skills
   ```

3. **View logs**:
   - Vercel Dashboard → your project → Deployments → logs

## Troubleshooting

- **Build fails**: Check build logs in Vercel dashboard
- **500 errors**: Set `DATABASE_URL` env var and redeploy
- **Blank page**: Check browser console (F12) for errors
- **Styles missing**: Browser cache issue, hard refresh (Cmd+Shift+R)
