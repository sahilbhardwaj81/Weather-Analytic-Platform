@echo off
echo.
echo ============================================
echo   🌧️ Rainfall Prediction System - Startup
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python not found! Please install Python 3.8+
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js 16+
    pause
    exit /b 1
)

echo ✅ Python found: 
python --version
echo.
echo ✅ Node.js found:
node --version
echo.

REM Start backend
echo.
echo 📦 Starting Backend...
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
pip install -q -r requirements.txt
echo Backend starting on http://localhost:5000...
start cmd /k "python app.py"

timeout /t 3 /nobreak

REM Start frontend
echo.
echo 🎨 Starting Frontend...
cd ..\frontend
if not exist node_modules (
    echo Installing dependencies...
    npm install
)
echo Frontend starting on http://localhost:3000...
start cmd /k "npm run dev"

echo.
echo ============================================
echo   ✅ System is starting!
echo   Frontend: http://localhost:3000
echo   Backend: http://localhost:5000
echo ============================================
echo.
echo Open your browser and go to:
echo http://localhost:3000
echo.
pause
