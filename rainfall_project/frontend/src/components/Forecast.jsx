import React from 'react';

function Forecast({ forecast }) {
  const getClassificationColor = (classification) => {
    const colorMap = {
      'No Rain': '#2ecc71',
      'Light Rain': '#3498db',
      'Moderate Rain': '#f39c12',
      'Heavy Rain': '#e74c3c',
      'Very Heavy Rain': '#c0392b'
    };
    return colorMap[classification] || '#95a5a6';
  };

  const getClassificationEmoji = (classification) => {
    const emojiMap = {
      'No Rain': '☀️',
      'Light Rain': '🌧️',
      'Moderate Rain': '⛈️',
      'Heavy Rain': '⛈️⛈️',
      'Very Heavy Rain': '⛈️⛈️⛈️'
    };
    return emojiMap[classification] || '🌧️';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return {
      day: days[date.getDay()],
      date: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' })
    };
  };

  return (
    <div className="forecast-section">
      <div className="section-header">
        <h2>📅 5-Day Forecast</h2>
      </div>

      <div className="forecast-grid">
        {forecast.map((day, index) => {
          const dateInfo = formatDate(day.date);
          const color = getClassificationColor(day.classification);

          return (
            <div key={index} className="forecast-card">
              <div className="forecast-date">
                <div className="forecast-day">{dateInfo.day}</div>
                <div className="forecast-date-num">{dateInfo.date} {dateInfo.month}</div>
              </div>

              <div className="forecast-emoji">
                {getClassificationEmoji(day.classification)}
              </div>

              <div className="forecast-temp">
                <span className="temp-value">{day.temperature_c}°</span>
              </div>

              <div className="forecast-humidity">
                <span>💧 {day.humidity_pct}%</span>
              </div>

              <div className="forecast-wind">
                <span>💨 {day.wind_speed_kmh} km/h</span>
              </div>

              <div className="forecast-rain-prob">
                <span className="prob-label">Rain Chance</span>
                <span className="prob-value" style={{ color }}>
                  {day.rainfall_probability_percent}%
                </span>
              </div>

              <div className="forecast-classification" style={{ backgroundColor: color, color: '#fff' }}>
                <div className="class-label">{day.classification}</div>
                <div className="class-amount">{day.estimated_rainfall_mm.toFixed(1)} mm</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="forecast-insights">
        {forecast && (
          <>
            <div className="insight">
              <span>🌧️ Wettest Day:</span>
              <strong>
                {forecast.reduce((max, day) => 
                  day.estimated_rainfall_mm > max.estimated_rainfall_mm ? day : max
                ).date} ({forecast.reduce((max, day) => 
                  day.estimated_rainfall_mm > max.estimated_rainfall_mm ? day : max
                ).estimated_rainfall_mm.toFixed(1)} mm)
              </strong>
            </div>
            <div className="insight">
              <span>📈 Highest Temp:</span>
              <strong>
                {Math.max(...forecast.map(d => d.temperature_c))}°C
              </strong>
            </div>
            <div className="insight">
              <span>💨 Highest Wind:</span>
              <strong>
                {Math.max(...forecast.map(d => d.wind_speed_kmh))} km/h
              </strong>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Forecast;
