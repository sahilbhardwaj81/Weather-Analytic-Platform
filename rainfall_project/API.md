# 📡 Rainfall Prediction API Documentation

## Base URL
```
http://localhost:5000
```

## Authentication
No authentication required for v1.0

## Response Format
All responses are in JSON format.

---

## Endpoints

### 1. Health Check

Check if the API is running and model is loaded.

**Endpoint:** `GET /api/health`

**Response:**
```json
{
  "status": "online",
  "model": "loaded"
}
```

**Status Codes:**
- `200 OK` - API is healthy
- `500 Internal Server Error` - Model loading failed

**Example:**
```bash
curl http://localhost:5000/api/health
```

---

### 2. Get Available Cities

Retrieve list of cities where predictions are available.

**Endpoint:** `GET /api/cities`

**Response:**
```json
[
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "London",
  "Dubai",
  "New York",
  "Tokyo",
  "Sydney"
]
```

**Status Codes:**
- `200 OK` - Successfully retrieved cities
- `500 Internal Server Error` - Server error

**Example:**
```bash
curl http://localhost:5000/api/cities
```

---

### 3. Predict Rainfall

Get rainfall prediction for a specific city.

**Endpoint:** `POST /api/predict`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "city": "Delhi",
  "use_live_weather": true
}
```

**Request Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| city | string | Yes | City name from /api/cities |
| use_live_weather | boolean | No | Use live weather API data (default: true) |

**Response:**
```json
{
  "city": "Delhi",
  "timestamp": "2024-01-15T10:30:00.123456",
  "live_weather": {
    "temperature": 28.5,
    "humidity": 65,
    "pressure": 1013,
    "cloud_cover": 45,
    "wind_speed": 15.2,
    "description": "partly cloudy",
    "feels_like": 30.1,
    "visibility": 10.0
  },
  "weather_api_error": null,
  "predictions": {
    "temperature_c": 29.3,
    "humidity_pct": 68.2,
    "wind_speed_kmh": 16.1,
    "pressure_hpa": 1012.5,
    "cloud_cover_pct": 52.3,
    "visibility_km": 10.0,
    "dew_point_c": 20.1,
    "aqi": 85.2
  },
  "rainfall": {
    "probability_percent": 72.5,
    "estimated_amount_mm": 12.3,
    "classification": "Moderate Rain",
    "risk_level": "Moderate"
  },
  "alerts": [
    {
      "type": "rain_warning",
      "message": "☔ Rainfall expected",
      "severity": "medium"
    }
  ]
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| city | string | City name |
| timestamp | string | ISO format timestamp |
| live_weather | object | Live weather data (null if API not configured) |
| weather_api_error | string | Error message if API fails (null if no error) |
| predictions | object | 8 predicted weather parameters |
| rainfall | object | Rainfall analysis results |
| alerts | array | Weather alerts |

**Rainfall Object:**
| Field | Type | Description |
|-------|------|-------------|
| probability_percent | number | 0-100 rain probability |
| estimated_amount_mm | number | Estimated rainfall in mm |
| classification | string | One of: No Rain, Light Rain, Moderate Rain, Heavy Rain, Very Heavy Rain |
| risk_level | string | One of: Low, Moderate, High |

**Classification Mapping:**
| Classification | Rainfall (mm) | Risk Level |
|---|---|---|
| No Rain | 0 | Low |
| Light Rain | 0-5 | Low |
| Moderate Rain | 5-20 | Moderate |
| Heavy Rain | 20-50 | High |
| Very Heavy Rain | >50 | High |

**Status Codes:**
- `200 OK` - Prediction successful
- `400 Bad Request` - Invalid city
- `500 Internal Server Error` - Server error

**Example:**
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"city": "Delhi", "use_live_weather": true}'
```

---

### 4. Get 5-Day Forecast

Retrieve 5-day rainfall forecast for a city.

**Endpoint:** `GET /api/forecast/<city>`

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| city | string | City name |

**Response:**
```json
{
  "city": "Delhi",
  "forecast": [
    {
      "date": "2024-01-15",
      "day": 1,
      "temperature_c": 29.3,
      "humidity_pct": 68.2,
      "wind_speed_kmh": 16.1,
      "cloud_cover_pct": 52.3,
      "rainfall_probability_percent": 72.5,
      "estimated_rainfall_mm": 12.3,
      "classification": "Moderate Rain"
    },
    {
      "date": "2024-01-16",
      "day": 2,
      "temperature_c": 28.5,
      "humidity_pct": 71.0,
      "wind_speed_kmh": 14.2,
      "cloud_cover_pct": 65.0,
      "rainfall_probability_percent": 85.0,
      "estimated_rainfall_mm": 25.5,
      "classification": "Heavy Rain"
    },
    ...
  ],
  "generated_at": "2024-01-15T10:30:00.123456"
}
```

**Status Codes:**
- `200 OK` - Forecast retrieved successfully
- `400 Bad Request` - Invalid city
- `500 Internal Server Error` - Server error

**Example:**
```bash
curl http://localhost:5000/api/forecast/Delhi
```

---

## Alert Types

### Alert Object
```json
{
  "type": "rain_warning",
  "message": "☔ Rainfall expected",
  "severity": "medium"
}
```

### Alert Types

| Type | Condition | Severity |
|------|-----------|----------|
| heat_warning | Temperature > 40°C | high |
| frost_warning | Temperature < 0°C | high |
| heavy_rain_warning | Rain probability > 80% | high |
| rain_warning | Rain probability > 60% | medium |
| wind_warning | Wind speed > 50 km/h | high |
| wind_caution | Wind speed > 30 km/h | medium |
| aqi_warning | AQI > 200 | high |
| aqi_caution | AQI > 150 | medium |

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid city"
}
```

### 404 Not Found
```json
{
  "error": "Endpoint not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Model not loaded"
}
```

---

## Data Types

### Weather Parameters
| Parameter | Type | Unit | Range |
|-----------|------|------|-------|
| temperature_c | number | °C | -50 to 50 |
| humidity_pct | number | % | 0-100 |
| wind_speed_kmh | number | km/h | 0-200 |
| pressure_hpa | number | hPa | 800-1200 |
| cloud_cover_pct | number | % | 0-100 |
| visibility_km | number | km | 0-50 |
| dew_point_c | number | °C | -50 to 50 |
| aqi | number | - | 0-500 |

---

## Rate Limiting (Future)

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```

---

## CORS Headers

All responses include CORS headers:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## Examples

### JavaScript/Fetch

```javascript
// Get prediction
const response = await fetch('http://localhost:5000/api/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    city: 'Delhi',
    use_live_weather: true
  })
});
const data = await response.json();
console.log(data.rainfall.probability_percent);
```

### Python/Requests

```python
import requests

# Get prediction
response = requests.post('http://localhost:5000/api/predict', json={
    'city': 'Delhi',
    'use_live_weather': True
})
data = response.json()
print(f"Rain probability: {data['rainfall']['probability_percent']}%")

# Get forecast
response = requests.get('http://localhost:5000/api/forecast/Delhi')
forecast = response.json()
for day in forecast['forecast']:
    print(f"{day['date']}: {day['classification']}")
```

### cURL

```bash
# Health check
curl http://localhost:5000/api/health

# Get cities
curl http://localhost:5000/api/cities

# Make prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"city":"Delhi"}'

# Get forecast
curl http://localhost:5000/api/forecast/Delhi
```

---

## Webhooks (Future)

```javascript
// Register webhook
POST /api/webhooks
{
  "url": "https://your-server.com/callback",
  "events": ["prediction_high_risk", "rainfall_alert"]
}

// Webhook payload
{
  "event": "rainfall_alert",
  "city": "Delhi",
  "data": {
    "probability": 85,
    "classification": "Heavy Rain"
  }
}
```

---

## Performance Metrics

### Response Times
- Health check: <50ms
- Get cities: <50ms
- Make prediction: 100-300ms
- Get forecast: 200-500ms

### Throughput
- Concurrent users: 100+
- Requests per second: 50+

---

## Versioning

Current Version: 1.0.0

Future versions may be accessed via:
```
http://localhost:5000/api/v2/predict
```

---

## Changelog

### Version 1.0.0 (Initial Release)
- ✅ Health check endpoint
- ✅ Get cities endpoint
- ✅ Rainfall prediction endpoint
- ✅ 5-day forecast endpoint
- ✅ Weather alerts
- ✅ CORS support
- ✅ Live weather API integration

### Version 2.0.0 (Planned)
- Rate limiting
- API authentication
- Webhooks
- Historical data storage
- Advanced forecasting
- User preferences

---

## Support

For API issues:
1. Check `/api/health` endpoint
2. Verify WEATHER_API_KEY in `.env`
3. Review logs in backend terminal
4. Ensure model file exists

---

**Last Updated:** July 2024
**API Version:** 1.0.0
