# 🎯 Netlify Deployment - Quick Reference

## ⚡ One-Click Deploy Settings

### If deploying from ROOT of repository:
```
Base directory:       frontend
Build command:        npm run build
Publish directory:    frontend/dist
```

### If deploying from FRONTEND folder only:
```
Base directory:       (leave empty)
Build command:        npm run build
Publish directory:    dist
```

## 🔐 Required Environment Variable

Add this in Netlify UI → Site settings → Environment variables:

```
Variable:  VITE_API_URL
Value:     https://your-backend-api.com/api
```

**⚠️ Important:** Replace with your actual backend URL!

## 🚀 Deploy Commands

### Via Netlify CLI:
```bash
cd frontend
netlify login
netlify deploy --prod
```

### Via Git:
```bash
git add .
git commit -m "Ready for production"
git push origin main
```
Then connect repository in Netlify UI.

## ✅ Build Verification

Test locally before deploying:
```bash
cd frontend
npm run build
npm run preview
```

Visit: http://localhost:4173

## 📋 Pre-Deployment Checklist

- [ ] Environment variable `VITE_API_URL` set in Netlify
- [ ] Backend API is live and accessible
- [ ] CORS enabled on backend for your Netlify domain
- [ ] `npm run build` succeeds locally
- [ ] All routes work in preview mode

## 🎉 That's It!

Your site will be live at: `https://your-site-name.netlify.app`

For custom domain, add it in Netlify UI → Site settings → Domain management
