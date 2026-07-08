# 📁 Project Structure Overview

## Complete Directory Layout

```
rainfall_project/
│
├── 📄 README.md                          # Main project documentation
├── 📄 SETUP.md                          # Installation & setup guide
├── 📄 API.md                            # API documentation
├── 📄 PROJECT_STRUCTURE.md              # This file
├── 📄 docker-compose.yml                # Docker orchestration
├── 📄 Dockerfile.backend                # Backend container
├── 📄 .gitignore                        # Git ignore rules
│
├── 🔧 start.bat                         # Windows startup script
├── 🔧 start.sh                          # macOS/Linux startup script
│
├── 📁 backend/                          # Backend Application
│   ├── app.py                           # Flask main application
│   ├── requirements.txt                 # Python dependencies
│   ├── .env.example                     # Environment template
│   │
│   └── 📁 __pycache__/                  # Python cache (auto-generated)
│
├── 📁 frontend/                         # React Frontend
│   ├── package.json                     # Node dependencies
│   ├── vite.config.js                   # Vite build config
│   ├── index.html                       # HTML template
│   ├── Dockerfile                       # Frontend container
│   │
│   ├── 📁 src/                          # React source code
│   │   ├── main.jsx                     # Entry point
│   │   ├── App.jsx                      # Main component
│   │   ├── App.css                      # Global styles
│   │   │
│   │   └── 📁 components/               # React components
│   │       ├── CitySelector.jsx         # City selection
│   │       ├── WeatherDisplay.jsx       # Weather info display
│   │       ├── RainfallPrediction.jsx   # Rainfall prediction UI
│   │       ├── Forecast.jsx             # 5-day forecast
│   │       └── AlertsPanel.jsx          # Weather alerts
│   │
│   ├── 📁 dist/                         # Build output (auto-generated)
│   ├── 📁 node_modules/                 # Dependencies (auto-generated)
│   └── 📁 public/                       # Static assets
│
├── 📁 models/                           # ML Models
│   └── weather_multi_output_model.joblib # Trained RandomForest model (134MB)
│
└── 📁 data/                             # Data files
    └── weather_dataset.csv              # Training dataset (optional)
```

## 📊 File Organization by Type

### 🐍 Python Backend Files
```
backend/
├── app.py                          # Main Flask application (600+ lines)
│   ├── Weather API client
│   ├── ML model loader
│   ├── Rainfall predictor class
│   ├── API route handlers
│   └── Alert generation
└── requirements.txt                # Dependencies list
```

### ⚛️ React Frontend Files
```
frontend/src/
├── App.jsx                         # Main app component (100+ lines)
│   ├── State management
│   ├── API integration
│   └── Layout structure
│
├── App.css                         # Global styling (1000+ lines)
│   ├── Color scheme & tokens
│   ├── Layout styles
│   ├── Component styles
│   └── Responsive design
│
└── components/
    ├── CitySelector.jsx            # City dropdown/grid
    ├── WeatherDisplay.jsx          # 8 weather parameters
    ├── RainfallPrediction.jsx      # Main prediction UI
    ├── Forecast.jsx                # 5-day forecast cards
    └── AlertsPanel.jsx             # Alert notifications
```

### 🔧 Configuration Files
```
├── .env.example                    # Environment template
├── .gitignore                      # Git ignore patterns
├── docker-compose.yml              # Docker services
├── Dockerfile.backend              # Backend image
├── frontend/Dockerfile             # Frontend image
├── frontend/vite.config.js         # Build configuration
└── frontend/package.json           # Node project config
```

### 📚 Documentation Files
```
├── README.md                       # Main documentation (1000+ lines)
├── SETUP.md                        # Installation guide (500+ lines)
├── API.md                          # API reference (400+ lines)
└── PROJECT_STRUCTURE.md            # This file
```

## 🎯 Key Components

### Backend Components

**1. Flask App (`app.py`)**
- 800+ lines of code
- REST API implementation
- Route handlers for all endpoints
- Error handling & validation

**2. RainfallPredictor Class**
```python
RainfallPredictor
├── classify_rainfall()              # Rainfall probability calculation
├── get_rainfall_classification()    # Amount → Category mapping
└── estimate_rainfall_amount()       # Amount estimation
```

**3. API Routes**
```
GET  /api/health                    # Health check
GET  /api/cities                    # List available cities
POST /api/predict                   # Make prediction
GET  /api/forecast/<city>           # 5-day forecast
```

### Frontend Components

**1. App.jsx (Main)**
- State management with useState
- API integration with fetch
- Loading & error handling
- Layout structure

**2. CitySelector (Sidebar)**
- Dropdown selector
- Grid buttons
- Loading states
- Multi-selection support

**3. WeatherDisplay (Section)**
- 8 weather cards
- Live weather banner
- Weather icons
- Real-time updates

**4. RainfallPrediction (Section)**
- Circular progress indicator
- Classification box
- Risk level badge
- Details table

**5. Forecast (Section)**
- 5 forecast cards
- Day-by-day breakdown
- Rainfall trends
- Insights summary

**6. AlertsPanel (Overlay)**
- Alert notifications
- Severity levels
- Dismissible alerts
- Real-time updates

## 📦 Dependencies

### Backend (Python)
```
Flask                2.3.3        # Web framework
Flask-CORS           4.0.0        # CORS support
pandas               2.0.3        # Data manipulation
numpy                1.24.3       # Numerical computing
scikit-learn         1.3.0        # ML algorithms
joblib               1.3.1        # Model serialization
requests             2.31.0       # HTTP client
python-dotenv        1.0.0        # Environment variables
gunicorn             21.2.0       # WSGI server
```

### Frontend (Node.js)
```
react                18.2.0        # UI library
react-dom            18.2.0        # React rendering
vite                 4.4.5         # Build tool
@vitejs/plugin-react 4.0.3         # React plugin
```

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   USER INTERACTION                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                    SELECT CITY
                         │
                         ▼
              ┌──────────────────────┐
              │  REACT FRONTEND      │
              │  (http://localhost:3000)
              └──────────┬───────────┘
                         │
                    API CALL (fetch)
                         │
                         ▼
              ┌──────────────────────┐
              │  FLASK BACKEND       │
              │  (http://localhost:5000)
              └──────────┬───────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
    LIVE WEATHER    ML MODEL        CALCULATIONS
    API CALL        PREDICTION      & ANALYSIS
    OpenWeatherMap  RandomForest    Classification
        │                │                │
        └────────────────┼────────────────┘
                         │
                    RESPONSE JSON
                         │
                         ▼
              ┌──────────────────────┐
              │  REACT COMPONENTS    │
              │  Display Results     │
              └──────────────────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │   USER SEES RESULTS    │
            │  - Predictions         │
            │  - Classifications     │
            │  - Alerts              │
            │  - Forecast            │
            └────────────────────────┘
```

## 🔌 API Integration Points

### OpenWeatherMap API
```
Request:
GET https://api.openweathermap.org/data/2.5/weather
    ?lat={latitude}&lon={longitude}
    &appid={WEATHER_API_KEY}
    &units=metric

Response:
{
  "main": { "temp", "humidity", "pressure", "feels_like" },
  "clouds": { "cloudiness" },
  "wind": { "speed" },
  "weather": [ { "description" } ],
  "visibility": number
}
```

### ML Model Interface
```python
Input (DataFrame):
- city: str
- latitude: float
- altitude_m: float
- month: int
- day_of_year: int
- prev_day_temperature_c: float
- prev_day_humidity_pct: float
- prev_day_pressure_hpa: float
- prev_day_wind_speed_kmh: float

Output (Array):
[temperature, humidity, wind_speed, pressure, 
 cloud_cover, visibility, dew_point, aqi]
```

## 🎨 Styling System

### Color Tokens (CSS Variables)
```css
--primary: #3498db        /* Blue */
--secondary: #2ecc71      /* Green */
--danger: #e74c3c         /* Red */
--warning: #f39c12        /* Orange */
--dark: #2c3e50           /* Dark gray */
--light: #ecf0f1          /* Light gray */
```

### Responsive Breakpoints
```css
Desktop:  > 1024px
Tablet:   768px - 1024px
Mobile:   < 768px
```

## 📝 File Sizes

| File | Size | Lines |
|------|------|-------|
| backend/app.py | 25 KB | 800 |
| frontend/App.css | 45 KB | 1200 |
| frontend/src/App.jsx | 8 KB | 250 |
| models/weather_multi_output_model.joblib | 134 MB | - |
| Total (without model) | ~150 KB | ~5000 |

## 🚀 Deployment Paths

### Development
```
start.sh / start.bat
├── Backend (Python Flask)
├── Frontend (React Dev Server)
└── Live reload enabled
```

### Production (Docker)
```
docker-compose up
├── Backend (Gunicorn + Flask)
├── Frontend (Node Serve)
└── Persistent volumes
```

### Cloud (AWS/GCP/Azure)
```
ECR/GCR Registry
├── Backend Image (Python)
├── Frontend Image (Node)
└── Load Balancer
```

## 📋 Checklist Before Deployment

- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] API keys set correctly
- [ ] Model file in correct location
- [ ] Backend runs without errors
- [ ] Frontend compiles successfully
- [ ] API endpoints responding
- [ ] Frontend connects to backend
- [ ] Predictions working correctly
- [ ] Alerts displaying
- [ ] Responsive design tested
- [ ] Performance acceptable
- [ ] Error handling working
- [ ] Documentation reviewed

## 🔐 Security Considerations

- [ ] .env file in .gitignore
- [ ] No API keys in code
- [ ] CORS properly configured
- [ ] Input validation on endpoints
- [ ] Error messages don't leak info
- [ ] Model file protected
- [ ] Rate limiting considered
- [ ] HTTPS in production

## 📊 Project Statistics

| Metric | Count |
|--------|-------|
| Python files | 1 |
| React components | 6 |
| CSS files | 1 |
| Configuration files | 5 |
| Documentation files | 4 |
| Total components | 12 |
| API endpoints | 4 |
| Weather parameters | 8 |
| Alert types | 8 |
| Supported cities | 8+ |

---

**Last Updated:** July 2024
**Version:** 1.0.0
**Total Project Size:** ~135 MB (includes 134 MB model)
