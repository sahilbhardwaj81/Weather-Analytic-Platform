#!/bin/bash

echo ""
echo "============================================"
echo "  🌧️ Rainfall Prediction System - Startup"
echo "============================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 not found! Please install Python 3.8+"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found! Please install Node.js 16+"
    exit 1
fi

echo "✅ Python found: $(python3 --version)"
echo "✅ Node.js found: $(node --version)"
echo ""

# Get the directory where the script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start backend in a new terminal
echo ""
echo "📦 Starting Backend..."
open -a Terminal "$SCRIPT_DIR/backend" <<'EOF'
cd "$(pwd)"
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi
source venv/bin/activate
pip install -q -r requirements.txt
echo "Backend starting on http://localhost:5000..."
python app.py
EOF

sleep 3

# Start frontend in a new terminal
echo "🎨 Starting Frontend..."
open -a Terminal "$SCRIPT_DIR/frontend" <<'EOF'
cd "$(pwd)"
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi
echo "Frontend starting on http://localhost:3000..."
npm run dev
EOF

echo ""
echo "============================================"
echo "  ✅ System is starting!"
echo "  Frontend: http://localhost:3000"
echo "  Backend: http://localhost:5000"
echo "============================================"
echo ""
echo "Open your browser and go to:"
echo "http://localhost:3000"
echo ""

# Open browser
sleep 5
open http://localhost:3000
