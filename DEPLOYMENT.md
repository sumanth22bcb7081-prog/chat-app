# 🚀 Deployment Instructions

## Option 1: Railway (Recommended - Free & Easy)

### Deploy Backend
1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your `chat-app` repository
4. Railway auto-detects `server/package.json`
5. Add these environment variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatapp
   JWT_SECRET=your_random_secret_key_here
   PORT=5000
   NODE_ENV=production
   CLIENT_URL=https://your-frontend-domain.vercel.app
   ```
6. Deploy! ✅
7. Copy the deployed backend URL

### Deploy Frontend
1. Go to https://vercel.com
2. Click "New Project" → Import your GitHub repo
3. Framework: Vite (select Vite)
4. Build command: `npm run build` (in client folder)
5. Output directory: `client/dist`
6. Add environment variable:
   ```
   VITE_API_URL=https://your-railway-backend-url.railway.app
   ```
7. Deploy! ✅

---

## Option 2: Render + Vercel

### Deploy Backend on Render
1. Go to https://render.com
2. Create "New" → "Web Service"
3. Connect your GitHub repo
4. Configure:
   - Name: `chat-app-server`
   - Environment: `Node`
   - Build command: `cd server && npm install`
   - Start command: `cd server && npm start`
5. Add environment variables (same as Railway)
6. Deploy!

### Deploy Frontend on Vercel
(Same as Railway option above)

---

## Option 3: Heroku (Legacy but still works)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add environment variables
heroku config:set MONGODB_URI="your_mongodb_url"
heroku config:set JWT_SECRET="your_secret"

# Deploy
git push heroku main
```

---

## Option 4: Docker + Heroku

```bash
# Build image
docker build -t chat-app .

# Tag for Heroku
docker tag chat-app heroku.com/your-app-name/web

# Login to Heroku registry
heroku container:login

# Push
heroku container:push web --app your-app-name

# Release
heroku container:release web --app your-app-name
```

---

## 📊 Deployment Comparison

| Platform | Ease | Cost | Speed | Recommendation |
|----------|------|------|-------|----------------|
| **Railway** | ⭐⭐⭐⭐⭐ | Free | Very Fast | ✅ Best |
| **Vercel** | ⭐⭐⭐⭐⭐ | Free | Very Fast | ✅ Frontend |
| **Render** | ⭐⭐⭐⭐ | Free | Fast | ✅ Good |
| **Heroku** | ⭐⭐⭐ | Paid | Moderate | Old |

---

## 🔗 Important: Environment Variables

**Backend Needs:**
```
MONGODB_URI = Your MongoDB connection string
JWT_SECRET = Random string for token signing
PORT = 5000 (or what platform assigns)
NODE_ENV = production
CLIENT_URL = Your frontend domain
```

**Frontend Needs:**
```
VITE_API_URL = Your backend domain
```

---

## ✅ After Deployment

1. Test the deployed app
2. Sign up with test credentials
3. Create a room
4. Test real-time messaging
5. Check console for errors

---

## 🆘 Common Deployment Issues

### CORS Errors
- Update `CLIENT_URL` in backend environment
- Ensure frontend and backend URLs match

### MongoDB Connection Failed
- Verify connection string format
- Check IP whitelist in MongoDB Atlas
- Ensure database exists

### Frontend Can't Reach Backend
- Check `VITE_API_URL` is correct
- No trailing slashes in URLs
- Verify backend is running

### Node Modules Issues
- Clear build cache
- Delete `node_modules`
- Reinstall: `npm install`

---

**Your app is ready to go live! 🎉**
