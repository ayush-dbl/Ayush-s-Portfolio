# Netlify Deployment Guide

This portfolio has been configured for Netlify hosting with:
- Frontend: Vite React app (static)
- Backend: Netlify Functions for API routes
- Database: PostgreSQL (recommended) or SQLite

## Quick Start

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ayush-tech-portfolio.git
git push -u origin main
```

### 2. Deploy to Netlify

#### Option A: Using Netlify UI (Recommended for beginners)

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Select your GitHub repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/public`
   - **Functions directory**: `netlify/functions`
5. Click "Deploy"

#### Option B: Using Netlify CLI

```bash
npm install -g netlify-cli
netlify deploy --prod --open
```

### 3. Configure Environment Variables

After deployment, set environment variables in Netlify dashboard:

**Production Settings:**
- Go to Site settings → Build & deploy → Environment
- Add the following variables:

| Variable | Value | Description |
|----------|-------|-------------|
| `DATABASE_URL` | `postgresql://user:password@host/dbname` | Your PostgreSQL connection string |
| `NODE_ENV` | `production` | Environment mode |

### 4. Database Setup

#### Option A: Neon (Recommended - Free tier available)

1. Go to [neon.tech](https://neon.tech)
2. Create a free account and new project
3. Copy your connection string (it looks like `postgresql://user:password@...`)
4. Add as `DATABASE_URL` in Netlify environment variables

#### Option B: Vercel Postgres

1. Go to [vercel.com](https://vercel.com)
2. Create a project and add Postgres storage
3. Copy the connection string
4. Add as `DATABASE_URL` in Netlify environment variables

#### Option C: Railway

1. Go to [railway.app](https://railway.app)
2. Create a new project with Postgres
3. Copy the PostgreSQL connection string
4. Add as `DATABASE_URL` in Netlify environment variables

### 5. Initialize Database

After deployment with DATABASE_URL set, the database tables will be created automatically on the first function execution.

Your portfolio will be live at: `https://your-site.netlify.app`

## Local Testing

### Test with Netlify CLI locally

```bash
netlify dev
# Site will be available at http://localhost:8888
```

### Test production build locally

```bash
npm run build
npm start
# Site will be available at http://localhost:5000
```

## Troubleshooting

### "DATABASE_URL must be set" error
- Ensure `DATABASE_URL` environment variable is set in Netlify dashboard
- Rebuild or redeploy your site after adding the environment variable

### Database connection timeouts
- Check that your database allows connections from Netlify's IP addresses
- For cloud databases, ensure firewall rules allow all IPs (0.0.0.0/0) or Netlify's IPs

### Functions not being called
- Check Netlify Functions logs in dashboard: Site settings → Functions
- Ensure `netlify/functions` directory structure is correct

## Architecture

### Frontend
- Built with Vite + React
- Static files served from `dist/public`
- SPA routing configured

### Backend - API Routes
- `/api/messages` - POST: Submit contact message, GET: Not available
- `/api/skills` - GET: Fetch skills
- `/api/experiences` - GET: Fetch experiences  
- `/api/projects` - GET: Fetch projects

All routes are implemented as Netlify Functions in `netlify/functions/` directory.

## Advanced Configuration

### Custom Domain
1. In Netlify dashboard, go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions for your domain registrar

### Form Submissions
To handle form submissions without backend, you can use Netlify Forms by adding `netlify` attribute to form:
```html
<form method="POST" netlify>
  <!-- form fields -->
</form>
```

## Performance Tips

- Images are automatically optimized by Netlify
- Cache settings can be configured in `netlify.toml` under `[[headers]]`
- API responses are cached based on HTTP headers set by functions

## Support

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Functions Guide](https://docs.netlify.com/functions/overview/)
- [Environment Variables in Netlify](https://docs.netlify.com/configure-builds/environment-variables/)
