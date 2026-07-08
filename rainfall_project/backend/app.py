"""
Rainfall Prediction Backend API
Integrates live weather data, ML model predictions, and rainfall classification
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import requests
from datetime import datetime, timedelta
import json
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration
WEATHER_API_KEY = os.getenv('WEATHER_API_KEY', 'YOUR_OPENWEATHERMAP_KEY')
MODEL_PATH = os.getenv('MODEL_PATH', '../models/weather_multi_output_model.joblib')

# City metadata with coordinates
CITY_INFO = {
    "Delhi": {"latitude": 28.6, "altitude_m": 216, "lon": 77.1},
    "Mumbai": {"latitude": 19.1, "altitude_m": 14, "lon": 72.8},
    "Bengaluru": {"latitude": 12.9, "altitude_m": 920, "lon": 77.6},
    "London": {"latitude": 51.5, "altitude_m": 35, "lon": -0.1},
    "Dubai": {"latitude": 25.2, "altitude_m": 16, "lon": 55.3},
    "New York": {"latitude": 40.7, "altitude_m": 10, "lon": -74.0},
    "Tokyo": {"latitude": 35.6, "altitude_m": 40, "lon": 139.7},
    "Sydney": {"latitude": -33.9, "altitude_m": 5, "lon": 151.2},
}

# Rainfall classification thresholds
RAINFALL_THRESHOLDS = {
    0: "No Rain",
    0.5: "Light Rain",
    5.0: "Moderate Rain",
    20.0: "Heavy Rain",
    50.0: "Very Heavy Rain"
}

# Load ML Model
try:
    model = joblib.load(MODEL_PATH)
    print(f"✓ Model loaded from {MODEL_PATH}")
except Exception as e:
    print(f"✗ Error loading model: {e}")
    model = None

# Model target names
TARGETS = [
    "temperature_c", "humidity_pct", "wind_speed_kmh", "pressure_hpa",
    "cloud_cover_pct", "visibility_km", "dew_point_c", "aqi",
]


class RainfallPredictor:
    """Handles rainfall prediction and classification"""
    
    @staticmethod
    def classify_rainfall(predicted_humidity, temperature, pressure, cloud_cover, dew_point):
        """
        Classify rainfall based on multiple weather parameters
        
        Algorithm: Uses ensemble of indicators
        - High humidity + low temp + high cloud = rain likely
        - Dew point depression (temp - dew_point) indicates condensation
        - Low pressure indicates storms
        """
        
        score = 0
        
        # Dew point depression (smaller = more rain likely)
        dew_depression = temperature - dew_point
        if dew_depression < 3:
            score += 30
        elif dew_depression < 5:
            score += 20
        elif dew_depression < 8:
            score += 10
            
        # Humidity indicator
        if predicted_humidity > 85:
            score += 30
        elif predicted_humidity > 75:
            score += 20
        elif predicted_humidity > 65:
            score += 10
            
        # Cloud cover
        if cloud_cover > 80:
            score += 20
        elif cloud_cover > 60:
            score += 15
        elif cloud_cover > 40:
            score += 10
            
        # Pressure (low pressure indicates storms)
        if pressure < 1000:
            score += 20
        elif pressure < 1010:
            score += 10
            
        return min(score, 100)  # Cap at 100
    
    @staticmethod
    def get_rainfall_classification(rainfall_mm):
        """Classify rainfall amount into categories"""
        if rainfall_mm < 0.5:
            return "No Rain"
        elif rainfall_mm < 5:
            return "Light Rain"
        elif rainfall_mm < 20:
            return "Moderate Rain"
        elif rainfall_mm < 50:
            return "Heavy Rain"
        else:
            return "Very Heavy Rain"
    
    @staticmethod
    def estimate_rainfall_amount(probability, humidity, cloud_cover):
        """Estimate rainfall amount based on probability and weather factors"""
        # Base calculation from probability
        base_rainfall = (probability / 100) * 30
        
        # Humidity multiplier
        humidity_factor = 1 + ((humidity - 70) / 100)
        
        # Cloud cover multiplier
        cloud_factor = cloud_cover / 100
        
        estimated_rainfall = base_rainfall * humidity_factor * cloud_factor
        return max(0, estimated_rainfall)


def fetch_live_weather(city):
    """Fetch live weather data from OpenWeatherMap API"""
    try:
        if city not in CITY_INFO:
            return None, f"City {city} not in database"
        
        city_data = CITY_INFO[city]
        url = f"https://api.openweathermap.org/data/2.5/weather?lat={city_data['latitude']}&lon={city_data['lon']}&appid={WEATHER_API_KEY}&units=metric"
        
        response = requests.get(url, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            return {
                "temperature": data['main']['temp'],
                "humidity": data['main']['humidity'],
                "pressure": data['main']['pressure'],
                "cloud_cover": data['clouds']['cloudiness'],
                "wind_speed": data['wind']['speed'] * 3.6,  # Convert m/s to km/h
                "description": data['weather'][0]['description'],
                "feels_like": data['main']['feels_like'],
                "visibility": data.get('visibility', 10000) / 1000,  # Convert to km
            }, None
        else:
            return None, f"API Error: {response.status_code}"
    except Exception as e:
        return None, str(e)


def prepare_prediction_input(city, live_weather=None):
    """Prepare input data for ML model prediction"""
    
    if city not in CITY_INFO:
        return None
    
    city_info = CITY_INFO[city]
    now = datetime.now()
    
    # Use live weather if available, otherwise use historical defaults
    if live_weather:
        prev_temp = live_weather.get('temperature', 25)
        prev_humidity = live_weather.get('humidity', 70)
        prev_pressure = live_weather.get('pressure', 1013)
        prev_wind = live_weather.get('wind_speed', 10)
    else:
        # Default fallback values
        prev_temp = 25
        prev_humidity = 70
        prev_pressure = 1013
        prev_wind = 10
    
    row = {
        "city": city,
        "latitude": city_info["latitude"],
        "altitude_m": city_info["altitude_m"],
        "month": now.month,
        "day_of_year": now.timetuple().tm_yday,
        "prev_day_temperature_c": prev_temp,
        "prev_day_humidity_pct": prev_humidity,
        "prev_day_pressure_hpa": prev_pressure,
        "prev_day_wind_speed_kmh": prev_wind,
    }
    
    return pd.DataFrame([row])


# ===== API ROUTES =====

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({"status": "online", "model": "loaded" if model else "error"}), 200


@app.route('/api/cities', methods=['GET'])
def get_cities():
    """Get list of available cities"""
    return jsonify(list(CITY_INFO.keys())), 200


@app.route('/api/predict', methods=['POST'])
def predict_rainfall():
    """
    Predict rainfall for a city
    
    POST /api/predict
    {
        "city": "Delhi",
        "use_live_weather": true
    }
    """
    try:
        data = request.json
        city = data.get('city')
        use_live_weather = data.get('use_live_weather', True)
        
        if not city or city not in CITY_INFO:
            return jsonify({"error": "Invalid city"}), 400
        
        if not model:
            return jsonify({"error": "Model not loaded"}), 500
        
        # Fetch live weather if requested
        live_weather = None
        weather_error = None
        if use_live_weather and WEATHER_API_KEY != 'YOUR_OPENWEATHERMAP_KEY':
            live_weather, weather_error = fetch_live_weather(city)
        
        # Prepare input for model
        X_new = prepare_prediction_input(city, live_weather)
        
        # Get predictions
        predictions = model.predict(X_new)
        prediction = predictions[0]
        
        # Extract predicted values
        predicted_temp = float(prediction[0])
        predicted_humidity = float(prediction[1])
        predicted_wind = float(prediction[2])
        predicted_pressure = float(prediction[3])
        predicted_cloud = float(prediction[4])
        predicted_visibility = float(prediction[5])
        predicted_dew = float(prediction[6])
        predicted_aqi = float(prediction[7])
        
        # Calculate rainfall probability
        rainfall_probability = RainfallPredictor.classify_rainfall(
            predicted_humidity, predicted_temp, predicted_pressure,
            predicted_cloud, predicted_dew
        )
        
        # Estimate rainfall amount
        estimated_rainfall = RainfallPredictor.estimate_rainfall_amount(
            rainfall_probability, predicted_humidity, predicted_cloud
        )
        
        # Classify rainfall
        rainfall_class = RainfallPredictor.get_rainfall_classification(estimated_rainfall)
        
        # Prepare response
        response = {
            "city": city,
            "timestamp": datetime.now().isoformat(),
            "live_weather": live_weather,
            "weather_api_error": weather_error,
            "predictions": {
                "temperature_c": round(predicted_temp, 2),
                "humidity_pct": round(max(0, min(100, predicted_humidity)), 2),
                "wind_speed_kmh": round(max(0, predicted_wind), 2),
                "pressure_hpa": round(max(900, predicted_pressure), 2),
                "cloud_cover_pct": round(max(0, min(100, predicted_cloud)), 2),
                "visibility_km": round(max(0, predicted_visibility), 2),
                "dew_point_c": round(predicted_dew, 2),
                "aqi": round(max(0, predicted_aqi), 2),
            },
            "rainfall": {
                "probability_percent": round(rainfall_probability, 2),
                "estimated_amount_mm": round(estimated_rainfall, 2),
                "classification": rainfall_class,
                "risk_level": "High" if rainfall_probability > 70 else "Moderate" if rainfall_probability > 40 else "Low",
            },
            "alerts": generate_alerts(predicted_temp, rainfall_probability, predicted_wind, predicted_aqi)
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/forecast/<city>', methods=['GET'])
def forecast(city):
    """
    Get extended forecast for next 5 days
    
    GET /api/forecast/Delhi
    """
    try:
        if city not in CITY_INFO:
            return jsonify({"error": "Invalid city"}), 400
        
        if not model:
            return jsonify({"error": "Model not loaded"}), 500
        
        forecasts = []
        base_weather = None
        
        # Get current weather
        if WEATHER_API_KEY != 'YOUR_OPENWEATHERMAP_KEY':
            base_weather, _ = fetch_live_weather(city)
        
        # Generate 5-day forecast
        for day_offset in range(5):
            prediction_date = datetime.now() + timedelta(days=day_offset)
            
            X_new = prepare_prediction_input(city, base_weather)
            X_new['day_of_year'] = prediction_date.timetuple().tm_yday
            X_new['month'] = prediction_date.month
            
            predictions = model.predict(X_new)
            prediction = predictions[0]
            
            predicted_temp = float(prediction[0])
            predicted_humidity = float(prediction[1])
            predicted_pressure = float(prediction[3])
            predicted_cloud = float(prediction[4])
            predicted_dew = float(prediction[6])
            
            rainfall_prob = RainfallPredictor.classify_rainfall(
                predicted_humidity, predicted_temp, predicted_pressure,
                predicted_cloud, predicted_dew
            )
            
            estimated_rainfall = RainfallPredictor.estimate_rainfall_amount(
                rainfall_prob, predicted_humidity, predicted_cloud
            )
            
            forecasts.append({
                "date": prediction_date.strftime("%Y-%m-%d"),
                "day": day_offset + 1,
                "temperature_c": round(float(prediction[0]), 2),
                "humidity_pct": round(max(0, min(100, float(prediction[1]))), 2),
                "wind_speed_kmh": round(max(0, float(prediction[2])), 2),
                "cloud_cover_pct": round(max(0, min(100, float(prediction[4]))), 2),
                "rainfall_probability_percent": round(rainfall_prob, 2),
                "estimated_rainfall_mm": round(estimated_rainfall, 2),
                "classification": RainfallPredictor.get_rainfall_classification(estimated_rainfall),
            })
        
        return jsonify({
            "city": city,
            "forecast": forecasts,
            "generated_at": datetime.now().isoformat()
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


def generate_alerts(temperature, rainfall_prob, wind_speed, aqi):
    """Generate weather alerts based on conditions"""
    alerts = []
    
    if temperature > 40:
        alerts.append({"type": "heat_warning", "message": "⚠️ Extreme heat warning", "severity": "high"})
    elif temperature < 0:
        alerts.append({"type": "frost_warning", "message": "❄️ Frost warning", "severity": "high"})
    
    if rainfall_prob > 80:
        alerts.append({"type": "heavy_rain_warning", "message": "🌧️ Heavy rainfall expected", "severity": "high"})
    elif rainfall_prob > 60:
        alerts.append({"type": "rain_warning", "message": "☔ Rainfall expected", "severity": "medium"})
    
    if wind_speed > 50:
        alerts.append({"type": "wind_warning", "message": "💨 Strong wind warning", "severity": "high"})
    elif wind_speed > 30:
        alerts.append({"type": "wind_caution", "message": "🌬️ Strong winds expected", "severity": "medium"})
    
    if aqi > 200:
        alerts.append({"type": "aqi_warning", "message": "🏭 Hazardous air quality", "severity": "high"})
    elif aqi > 150:
        alerts.append({"type": "aqi_caution", "message": "😷 Poor air quality", "severity": "medium"})
    
    return alerts


if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)
