import React, { useState, useEffect } from 'react';
import CitySelector from './components/CitySelector';
import WeatherDisplay from './components/WeatherDisplay';
import RainfallPrediction from './components/RainfallPrediction';
import Forecast from './components/Forecast';
import AlertsPanel from './components/AlertsPanel';
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [useLiveWeather, setUseLiveWeather] = useState(true);

  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

  useEffect(() => {
    fetchPrediction(selectedCity);
  }, [selectedCity]);

  const fetchPrediction = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE}/api/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: city,
          use_live_weather: useLiveWeather
        })
      });

      if (!response.ok) throw new Error('Failed to fetch prediction');
      const data = await response.json();
      setPrediction(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching prediction:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchForecast = async (city) => {
    try {
      const response = await fetch(`${API_BASE}/api/forecast/${city}`);
      if (!response.ok) throw new Error('Failed to fetch forecast');
      const data = await response.json();
      setForecast(data);
    } catch (err) {
      console.error('Error fetching forecast:', err);
    }
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    fetchForecast(city);
  };

  const handleRefresh = () => {
    fetchPrediction(selectedCity);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <h1>🌧️ Rainfall Prediction System</h1>
            <p>Real-time weather analysis with probabilistic forecasting</p>
          </div>
          <button className="refresh-btn" onClick={handleRefresh} disabled={loading}>
            {loading ? '⏳ Updating...' : '🔄 Refresh'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="sidebar">
          <CitySelector 
            selectedCity={selectedCity} 
            onCityChange={handleCityChange}
            loading={loading}
          />
          <div className="options-panel">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                checked={useLiveWeather}
                onChange={(e) => setUseLiveWeather(e.target.checked)}
              />
              <span>Use Live Weather API</span>
            </label>
          </div>
        </div>

        <div className="content">
          {error && (
            <div className="error-banner">
              ⚠️ {error}
            </div>
          )}

          {loading && !prediction ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading prediction data...</p>
            </div>
          ) : prediction ? (
            <>
              {prediction.alerts && prediction.alerts.length > 0 && (
                <AlertsPanel alerts={prediction.alerts} />
              )}

              <div className="dashboard-grid">
                <div className="section">
                  <WeatherDisplay 
                    prediction={prediction}
                    liveWeather={prediction.live_weather}
                  />
                </div>

                <div className="section">
                  <RainfallPrediction prediction={prediction} />
                </div>
              </div>

              {forecast && (
                <div className="section full-width">
                  <Forecast forecast={forecast.forecast} />
                </div>
              )}
            </>
          ) : null}
        </div>
      </main>

      <footer className="app-footer">
        <p>Powered by Machine Learning • Data Updated {prediction?.timestamp ? new Date(prediction.timestamp).toLocaleTimeString() : 'N/A'}</p>
      </footer>
    </div>
  );
}

export default App;
