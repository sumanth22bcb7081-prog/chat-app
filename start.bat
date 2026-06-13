@echo off
echo Starting Chat Application...

REM Terminal 1: Backend
echo Starting Backend Server...
cd server
call npm install >nul 2>&1
echo Backend dependencies installed

REM Check if .env exists
if not exist .env (
  copy .env.example .env
  echo Created .env file. Please edit with your MongoDB URI
)

echo Starting server on http://localhost:5000
start cmd /k npm run dev

REM Wait a bit for server to start
timeout /t 2 /nobreak

REM Terminal 2: Frontend
echo.
echo Starting Frontend...
cd ..
cd client
call npm install >nul 2>&1
echo Frontend dependencies installed

echo Starting client on http://localhost:3000
start cmd /k npm run dev

echo.
echo Application Started!
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.
