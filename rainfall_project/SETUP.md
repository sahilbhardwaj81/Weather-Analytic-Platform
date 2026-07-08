# 🚀 Installation & Setup Guide

## Prerequisites Checklist

- ✅ Python 3.8+ installed
- ✅ Node.js 16+ and npm installed
- ✅ Git installed
- ✅ OpenWeatherMap API key (free from https://openweathermap.org/api)
- ✅ Text editor (VS Code recommended)

## Step-by-Step Setup

### Step 1: Clone/Extract the Project

```bash
# If you have a zip file
unzip rainfall_project.zip
cd rainfall_project

# Or if cloned
git clone <repository>
cd rainfall_project
```

### Step 2: Backend Setup

#### 2.1 Navigate to backend directory
```bash
cd backend
```

#### 2.2 Create Python virtual environment (Recommended)
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### 2.3 Install Python dependencies
```bash
pip install -r requirements.txt
```

#### 2.4 Set up environment variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your settings
# On Windows: notepad .env
# On macOS/Linux: nano .env
```

Edit `.env` and add your OpenWeatherMap API key:
```
WEATHER_API_KEY=your_actual_api_key_here
PORT=5000
DEBUG=True
MODEL_PATH=../models/weather_multi_output_model.joblib
```

#### 2.5 Verify model file
Make sure `weather_multi_output_model.joblib` exists in `models/` directory. If not, the backend will still work but won't make predictions.

#### 2.6 Start backend server
```bash
python app.py
```

You should see:
```
✓ Model loaded from ../models/weather_multi_output_model.joblib
 * Running on http://0.0.0.0:5000
```

Leave this terminal open!

### Step 3: Frontend Setup (New Terminal)

#### 3.1 Navigate to frontend directory
```bash
cd frontend
```

#### 3.2 Install Node dependencies
```bash
npm install
```

This will download all required React and build dependencies (~500MB).

#### 3.3 Configure API endpoint (Optional)
The frontend automatically looks for the backend at `http://localhost:5000`. If you're using a different address, create a `.env` file:

```bash
# Create .env in frontend/
echo "VITE_API_BASE=http://localhost:5000" > .env
```

#### 3.4 Start development server
```bash
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

You should now see the Rainfall Prediction System interface!

## 🧪 Testing the System

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
# Expected: {"status": "online", "model": "loaded"}
```

### Test 2: Get Cities
```bash
curl http://localhost:5000/api/cities
# Expected: ["Delhi", "Mumbai", "Bengaluru", "London", ...]
```

### Test 3: Make a Prediction
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"city": "Delhi", "use_live_weather": false}'
```

### Test 4: Get Forecast
```bash
curl http://localhost:5000/api/forecast/Delhi
```

## 🐳 Docker Setup (Alternative)

If you have Docker and Docker Compose installed:

### Build and Run with Docker Compose
```bash
# Make sure you're in the project root
cd rainfall_project

# Create .env for Docker
echo "WEATHER_API_KEY=your_api_key" > .env

# Build and start services
docker-compose up --build

# Services will be available at:
# Backend: http://localhost:5000
# Frontend: http://localhost:3000
```

### View logs
```bash
docker-compose logs -f
```

### Stop services
```bash
docker-compose down
```

## 🆘 Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'flask'"

**Solution:**
```bash
# Make sure your virtual environment is activated
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

# Then install requirements
pip install -r requirements.txt
```

### Issue: "Port 5000 is already in use"

**Solution:**
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5000
kill -9 <PID>

# Or use a different port in .env
echo "PORT=5001" >> .env
```

### Issue: "npm: command not found"

**Solution:**
- Download and install Node.js from https://nodejs.org
- Restart terminal/cmd after installation

### Issue: Weather API returns "Invalid API key"

**Solution:**
1. Go to https://openweathermap.org/api
2. Sign up for a free account
3. Copy your API key
4. Update `WEATHER_API_KEY` in `.env`
5. Restart backend: `python app.py`

### Issue: Frontend shows "Cannot GET /api/cities"

**Solution:**
1. Verify backend is running: Check terminal where you started `python app.py`
2. Verify API address: Check browser console (F12 → Console tab)
3. Check CORS: Backend should show `CORS enabled for all origins`

### Issue: "Could not find the model file"

**Solution:**
The application will still work but won't make predictions. Either:
1. Place `weather_multi_output_model.joblib` in `models/` directory
2. Or update `MODEL_PATH` in `.env`

## 📊 Adding More Cities

To add new cities to the system:

1. Open `backend/app.py`
2. Find the `CITY_INFO` dictionary
3. Add your city with coordinates:

```python
CITY_INFO = {
    "Delhi": {"latitude": 28.6, "altitude_m": 216, "lon": 77.1},
    "YOUR_CITY": {"latitude": XX.X, "altitude_m": XXX, "lon": XX.X},
}
```

3. Restart the backend server
4. The city will appear in the frontend dropdown

### Finding City Coordinates
- Use Google Maps
- Search "City name latitude longitude"
- Use https://nominatim.openstreetmap.org/

## 🔄 Typical Workflow

### Development
```bash
# Terminal 1 - Backend
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python app.py

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

### Production
```bash
# Using Docker Compose
docker-compose up --build

# Or manual deployment
python app.py  # Backend
npm run build && npm run preview  # Frontend
```

## 🚢 Deployment

### AWS
1. Package as Docker containers
2. Deploy backend to EC2 or ECS
3. Deploy frontend to S3 + CloudFront

### Heroku
```bash
heroku create rainfall-api
git push heroku main
```

### Local VPS
1. Install Python, Node.js
2. Set up SSL with Let's Encrypt
3. Configure Nginx reverse proxy
4. Use PM2 or systemd for auto-restart

## 📈 Performance Optimization

### Backend
- Use gunicorn with multiple workers
- Enable caching for predictions
- Implement database for historical data

### Frontend
- Use npm run build for production
- Enable compression in web server
- Cache API responses

## 🔐 Security Checklist

- [ ] API key stored in `.env` (not in code)
- [ ] `.env` file in `.gitignore`
- [ ] CORS restricted to specific domains in production
- [ ] Rate limiting implemented
- [ ] Input validation on all API endpoints
- [ ] HTTPS enabled in production
- [ ] Regular dependency updates

## 📞 Getting Help

1. **Check logs**
   ```bash
   # Backend logs appear in terminal
   # Frontend logs in browser console (F12)
   ```

2. **Enable debug mode**
   ```bash
   # In .env
   DEBUG=True
   ```

3. **Check status**
   ```bash
   curl http://localhost:5000/api/health
   ```

4. **Review documentation**
   - Check README.md for detailed information
   - Review API endpoints documentation

## ✅ Verification Checklist

After setup, verify:
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] `/api/health` returns {"status": "online"}
- [ ] `/api/cities` returns list of cities
- [ ] UI displays city selector
- [ ] Can make predictions
- [ ] 5-day forecast loads
- [ ] Alerts display correctly

## 🎉 You're Ready!

Once everything is set up:
1. Open http://localhost:3000
2. Select a city
3. View real-time rainfall predictions
4. Check the 5-day forecast
5. Monitor weather alerts

Enjoy using the Rainfall Prediction System! 🌧️
