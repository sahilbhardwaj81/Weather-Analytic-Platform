import React from 'react';

function WeatherDisplay({ prediction, liveWeather }) {
  const pred = prediction.predictions;

  const getWeatherIcon = (cloud, humidity) => {
    if (cloud > 80) return '☁️';
    if (cloud > 50) return '⛅';
    if (humidity > 80) return '💧';
    return '☀️';
  };

  const WeatherCard = ({ icon, label, value, unit }) => (
    <div className="weather-card">
      <div className="weather-icon">{icon}</div>
      <div className="weather-label">{label}</div>
      <div className="weather-value">{value}{unit}</div>
    </div>
  );

  return (
    <div className="weather-display">
      <div className="section-header">
        <h2>🌤️ Weather Predictions</h2>
        {liveWeather && <span className="live-badge">LIVE DATA</span>}
      </div>

      {liveWeather && (
        <div className="live-weather-banner">
          <div className="banner-item">
            <span>🌡️ Current Temp:</span> <strong>{liveWeather.temperature}°C</strong>
          </div>
          <div className="banner-item">
            <span>💧 Humidity:</span> <strong>{liveWeather.humidity}%</strong>
          </div>
          <div className="banner-item">
            <span>💨 Wind:</span> <strong>{(liveWeather.wind_speed).toFixed(1)} km/h</strong>
          </div>
        </div>
      )}

      <div className="weather-grid">
        <WeatherCard 
          icon="🌡️" 
          label="Temperature" 
          value={pred.temperature_c} 
          unit="°C"
        />
        <WeatherCard 
          icon="💧" 
          label="Humidity" 
          value={pred.humidity_pct} 
          unit="%"
        />
        <WeatherCard 
          icon="🌪️" 
          label="Wind Speed" 
          value={pred.wind_speed_kmh} 
          unit=" km/h"
        />
        <WeatherCard 
          icon="📊" 
          label="Pressure" 
          value={pred.pressure_hpa} 
          unit=" hPa"
        />
        <WeatherCard 
          icon={getWeatherIcon(pred.cloud_cover_pct, pred.humidity_pct)} 
          label="Cloud Cover" 
          value={pred.cloud_cover_pct} 
          unit="%"
        />
        <WeatherCard 
          icon="👁️" 
          label="Visibility" 
          value={pred.visibility_km} 
          unit=" km"
        />
        <WeatherCard 
          icon="💨" 
          label="Dew Point" 
          value={pred.dew_point_c} 
          unit="°C"
        />
        <WeatherCard 
          icon={pred.aqi > 150 ? '😷' : '✨'} 
          label="Air Quality" 
          value={pred.aqi} 
          unit=""
        />
      </div>

      <div className="prediction-note">
        <p>📌 <strong>Note:</strong> These predictions are based on ML model analysis of weather patterns and current conditions. For the most accurate forecasting, check official meteorological services.</p>
      </div>
    </div>
  );
}

export default WeatherDisplay;
