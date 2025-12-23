# 🚀 Backend Deployment Guide - Render

## ✅ Production Ready

Your Node.js backend is configured for deployment on **Render** (free tier).

---

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas account created
- [ ] MongoDB connection string obtained
- [ ] Code committed to Git repository
- [ ] GitHub repository created

---

## 🗄️ Step 1: Setup MongoDB Atlas

### Create Free MongoDB Cluster:

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up and create a **FREE M0 cluster**
3. Choose a cloud provider and region
4. Create a database user:
   - Username: `saavant_user`
   - Password: (generate a strong one and save it!)
5. Add IP address:
   - Click "Network Access" → "Add IP Address"
   - Choose **"Allow access from anywhere"** (0.0.0.0/0)
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy: `mongodb+srv://saavant_user:<password>@cluster0.xxxxx.mongodb.net/saavant`
   - Replace `<password>` with your actual password

---

## 🔧 Step 2: Deploy to Render

### Option 1: Via Render Dashboard (Recommended)

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Backend ready for deployment"
   git push origin main
   ```

2. **Go to Render:**
   - Visit https://dashboard.render.com
   - Sign up with GitHub

3. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `saavant` repository

4. **Configure Build Settings:**
   ```
   Name:              saavant-backend
   Region:            Oregon (or closest to you)
   Branch:            main
   Root Directory:    backend
   Runtime:           Node
   Build Command:     npm install
   Start Command:     npm start
   ```

5. **Set Environment Variables:**
   Click "Advanced" → Add environment variables:
   
   ```
   MONGODB_URI=mongodb+srv://saavant_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/saavant
   
   JWT_ACCESS_SECRET=your_generated_random_secret_1
   
   JWT_REFRESH_SECRET=your_generated_random_secret_2
   
   ACCESS_TOKEN_EXPIRES_IN=15m
   
   REFRESH_TOKEN_EXPIRES_IN=7d
   
   CLIENT_ORIGIN=https://your-frontend.netlify.app
   
   NODE_ENV=production
   ```

6. **Deploy:**
   - Click "Create Web Service"
   - Wait 2-3 minutes for deployment
   - Get your backend URL: `https://saavant-backend.onrender.com`

---

## 🌐 Step 3: Update Frontend

Once backend is deployed, update your **Netlify** frontend:

1. Go to your Netlify site dashboard
2. **Site settings** → **Environment variables**
3. Update `VITE_API_URL`:
   ```
   VITE_API_URL=https://saavant-backend.onrender.com/api
   ```
4. **Deploys** → **Trigger deploy**

---

## 🔄 Step 4: Update Backend CORS

After frontend redeploys, update backend's `CLIENT_ORIGIN`:

1. Go to Render dashboard → Your service
2. **Environment** → Edit `CLIENT_ORIGIN`
3. Set to: `https://your-frontend.netlify.app`
4. Save (auto-redeploys)

---

## 🌱 Step 5: Seed Database (Optional)

After first deployment, seed your database:

1. Go to Render dashboard → Your service
2. Click **"Shell"** tab
3. Run:
   ```bash
   npm run seed
   ```

This creates test users:
- Teacher: `teacher@test.com` / `teacher123`
- Student: `student1@test.com` / `student123`
- Admin: `admin@test.com` / `admin123`

---

## 🧪 Testing Your API

Test if backend is live:

```bash
# Check health endpoint
curl https://saavant-backend.onrender.com/api/health

# Should return:
{"status":"ok","timestamp":"2024-12-23T..."}
```

---

## 📝 Important Notes

### Free Tier Limitations:
- ⚠️ **Cold starts:** Service spins down after 15 min of inactivity
- ⚠️ **Startup time:** First request after inactivity takes 30-60 seconds
- ✅ **Solution:** Use a free uptime monitor (UptimeRobot) to ping every 10 min

### Auto-Deploy:
- Every push to `main` branch auto-deploys
- View logs in Render dashboard

### Environment Variables:
- Never commit `.env` to Git
- Always set secrets in Render dashboard

---

## 🔐 Generate JWT Secrets

Run in PowerShell:
```powershell
# Generate Access Secret
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})

# Generate Refresh Secret (run again)
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to MongoDB"
**Solution:** Check MongoDB Atlas IP whitelist (0.0.0.0/0)

### Issue: "CORS error from frontend"
**Solution:** Verify `CLIENT_ORIGIN` matches your Netlify URL exactly

### Issue: "Service won't start"
**Solution:** Check Render logs for errors. Ensure all env vars are set.

### Issue: "404 on API calls"
**Solution:** Ensure frontend uses correct URL with `/api` suffix

---

## ✅ Final Checklist

- [ ] Backend deployed on Render
- [ ] MongoDB Atlas connected
- [ ] Frontend `VITE_API_URL` updated
- [ ] Backend `CLIENT_ORIGIN` updated
- [ ] Database seeded with test data
- [ ] Test login works on live site

---

## 🎉 You're Live!

Your full-stack application is now deployed:
- **Frontend:** https://your-site.netlify.app
- **Backend:** https://saavant-backend.onrender.com
- **Database:** MongoDB Atlas

**Happy deploying! 🚀**
