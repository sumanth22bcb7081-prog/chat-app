# 🚀 Chat Application - Complete Setup & Deployment Guide

## ✅ Project Complete!

All files have been pushed to your GitHub repository: **https://github.com/sumanth22bcb7081-prog/chat-app**

---

## 📋 Quick Start (5 Minutes)

### Prerequisites
- Node.js v14+ installed
- MongoDB (local or cloud)
- Git

### Step 1: Clone Repository
```bash
git clone https://github.com/sumanth22bcb7081-prog/chat-app.git
cd chat-app
```

### Step 2: Setup MongoDB

**Option A - Local MongoDB:**
```bash
# Windows/Mac/Linux - Download from https://www.mongodb.com/try/download/community
mongo  # Start MongoDB
```

**Option B - MongoDB Atlas (Cloud - Recommended):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free tier available)
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/chatapp`

### Step 3: Setup Backend
```bash
cd server
npm install

# Create .env file
cp .env.example .env

# Edit .env:
# MONGODB_URI=mongodb://localhost:27017/chatapp
# (or paste your MongoDB Atlas connection string)
# JWT_SECRET=your_secret_key_123
# PORT=5000
# CLIENT_URL=http://localhost:3000

# Start server
npm run dev
```

✅ You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

### Step 4: Setup Frontend (New Terminal)
```bash
cd client
npm install
npm run dev
```

✅ You should see:
```
➜  Local:   http://localhost:3000/
```

### Step 5: Test the App
1. Open **http://localhost:3000**
2. Sign up with:
   - Username: `john`
   - Email: `john@test.com`
   - Password: `123456`
3. Open another tab/browser and sign up with:
   - Username: `jane`
   - Email: `jane@test.com`
   - Password: `123456`
4. Create a room and start chatting! 💬

---

## 🌐 Deployment Guide

### Option 1: Deploy with Railway (Recommended - Free)

#### Backend Deployment:
1. Go to https://railway.app
2. Sign up with GitHub
3. Create new project → GitHub repo
4. Select `sumanth22bcb7081-prog/chat-app`
5. Add MongoDB plugin (or use Atlas)
6. Set environment variables in Railway dashboard:
   ```
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=your_secret_key
   PORT=5000
   CLIENT_URL=https://your-frontend-url.com
   NODE_ENV=production
   ```
7. Deploy! Railway will auto-detect `server/package.json`

#### Frontend Deployment:
1. Go to https://vercel.com
2. Import project from GitHub
3. Select `chat-app` repo
4. Set build command: `cd client && npm run build`
5. Set output directory: `client/dist`
6. Add environment variable:
   ```
   VITE_API_URL=https://your-railway-backend-url.com
   ```
7. Deploy!

### Option 2: Deploy with Render + Vercel

#### Backend on Render:
1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub repo
4. Settings:
   - Build command: `cd server && npm install`
   - Start command: `cd server && npm start`
   - Environment variables (same as above)
5. Deploy!

#### Frontend on Vercel:
(Same as Option 1)

### Option 3: Docker Deployment

Create `docker-compose.yml` in root:
```yaml
version: '3.8'
services:
  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: chatapp

  server:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://mongo:27017/chatapp
      JWT_SECRET: your_secret_key
      CLIENT_URL: http://localhost:3000
    depends_on:
      - mongo

  client:
    build: ./client
    ports:
      - "3000:3000"
    depends_on:
      - server
```

Run:
```bash
docker-compose up
```

---

## 📁 Project Structure

```
chat-app/
├── server/                    # Backend (Node.js + Express + Socket.io)
│   ├── middleware/auth.js     # JWT verification
│   ├── models/                # MongoDB schemas
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Room.js
│   ├── routes/                # API endpoints
│   │   ├── auth.js
│   │   ├── messages.js
│   │   └── rooms.js
│   ├── server.js              # Main server file
│   ├── package.json
│   └── .env.example
│
├── client/                    # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth.jsx
│   │   │   └── Chat.jsx
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── MessageList.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   ├── RoomList.jsx
│   │   │   └── UserList.jsx
│   │   ├── styles/            # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Rooms
- `GET /api/rooms` - Get all public rooms
- `GET /api/rooms/my-rooms` - Get user's rooms
- `POST /api/rooms` - Create new room
- `POST /api/rooms/:roomId/join` - Join a room
- `POST /api/rooms/:roomId/leave` - Leave a room

### Messages
- `GET /api/messages/room/:roomId` - Get room messages
- `POST /api/messages` - Send message
- `DELETE /api/messages/:messageId` - Delete message

---

## 🔌 WebSocket Events

### Client → Server
- `user_join` - User joins a room
- `send_message` - Send a message
- `typing` - User is typing
- `stop_typing` - User stopped typing

### Server → Client
- `receive_message` - Message received
- `user_joined` - New user joined
- `user_left` - User left room
- `user_typing` - User is typing
- `user_stop_typing` - User stopped typing
- `online_users` - List of online users

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongo  # or mongod on Windows

# If using Atlas, verify connection string in .env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatapp
```

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Frontend Can't Connect to Backend
- Verify backend is running on `http://localhost:5000`
- Check CORS settings in `server/server.js`
- Frontend should be on `http://localhost:3000`

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Technologies Used

**Frontend:**
- React 18 - UI library
- Vite - Fast build tool
- Socket.io-client - Real-time communication
- Axios - HTTP client
- React Router - Routing

**Backend:**
- Node.js - Runtime
- Express - Web framework
- Socket.io - WebSocket library
- MongoDB - Database
- Mongoose - ODM
- JWT - Authentication
- bcryptjs - Password hashing

---

## 🎯 Features

✅ User authentication (sign up/login)  
✅ Real-time messaging with Socket.io  
✅ Create and join chat rooms  
✅ Online user status  
✅ Typing indicators  
✅ Message history  
✅ Responsive UI  
✅ JWT-based security  
✅ Password hashing  

---

## 🚀 Next Steps

1. **Test Locally** - Follow Quick Start guide
2. **Deploy** - Choose deployment option
3. **Customize** - Add features, change styles
4. **Scale** - Add more features as needed

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check console logs for errors

---

## 📝 License

MIT

---

**Happy Chatting! 💬**
