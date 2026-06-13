#!/bin/bash

echo "🚀 Starting Chat Application..."

# Terminal 1: Backend
echo "📦 Starting Backend Server..."
cd server
npm install 2>/dev/null
echo "✅ Backend dependencies installed"

# Check if .env exists
if [ ! -f .env ]; then
  cp .env.example .env
  echo "⚠️  Created .env file. Please edit with your MongoDB URI"
fi

echo "Starting server on http://localhost:5000"
npm run dev &
SERVER_PID=$!
sleep 2

# Terminal 2: Frontend
echo ""
echo "🎨 Starting Frontend..."
cd ../client
npm install 2>/dev/null
echo "✅ Frontend dependencies installed"

echo "Starting client on http://localhost:3000"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Application Started!"
echo "🌐 Frontend: http://localhost:3000"
echo "🖥️  Backend: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

wait
