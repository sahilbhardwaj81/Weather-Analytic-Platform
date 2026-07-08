import React from 'react';

function RainfallPrediction({ prediction }) {
  const rainfall = prediction.rainfall;

  const getRiskColor = (probability) => {
    if (probability > 80) return '#e74c3c'; // Red
    if (probability > 60) return '#f39c12'; // Orange
    if (probability > 40) return '#f1c40f'; // Yellow
    return '#2ecc71'; // Green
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

  const getRiskColor2 = (classification) => {
    const colorMap = {
      'No Rain': '#2ecc71',
      'Light Rain': '#3498db',
      'Moderate Rain': '#f39c12',
      'Heavy Rain': '#e74c3c',
      'Very Heavy Rain': '#c0392b'
    };
    return colorMap[classification] || '#95a5a6';
  };

  const CircularProgress = ({ percentage, color }) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <svg width="120" height="120" className="circular-progress">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#ecf0f1"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s' }}
        />
        <text x="60" y="65" textAnchor="middle" fontSize="24" fontWeight="bold" fill={color}>
          {Math.round(percentage)}%
        </text>
      </svg>
    );
  };

  return (
    <div className="rainfall-prediction">
      <div className="section-header">
        <h2>🌧️ Rainfall Analysis</h2>
      </div>

      <div className="rainfall-main">
        {/* Probability Section */}
        <div className="probability-section">
          <h3>Chance of Rain</h3>
          <div className="probability-display">
            <CircularProgress 
              percentage={rainfall.probability_percent}
              color={getRiskColor(rainfall.probability_percent)}
            />
          </div>
          <div className="probability-interpretation">
            <p className="interpretation-text">
              {rainfall.probability_percent > 80 && "⚠️ Very likely to rain"}
              {rainfall.probability_percent > 60 && rainfall.probability_percent <= 80 && "⚠️ Likely to rain"}
              {rainfall.probability_percent > 40 && rainfall.probability_percent <= 60 && "⚠️ Possible rain"}
              {rainfall.probability_percent > 20 && rainfall.probability_percent <= 40 && "💧 Unlikely rain"}
              {rainfall.probability_percent <= 20 && "☀️ Very unlikely rain"}
            </p>
          </div>
        </div>

        {/* Classification Section */}
        <div className="classification-section">
          <h3>Rain Classification</h3>
          <div className="classification-box" style={{ borderColor: getRiskColor2(rainfall.classification) }}>
            <div className="emoji" style={{ fontSize: '3em' }}>
              {getClassificationEmoji(rainfall.classification)}
            </div>
            <div className="classification-name" style={{ color: getRiskColor2(rainfall.classification) }}>
              {rainfall.classification}
            </div>
            <div className="rain-amount">
              {rainfall.estimated_amount_mm.toFixed(1)} mm
            </div>
          </div>
        </div>

        {/* Risk Level Section */}
        <div className="risk-level-section">
          <h3>Risk Level</h3>
          <div className={`risk-badge risk-${rainfall.risk_level.toLowerCase()}`}>
            <span className="risk-icon">
              {rainfall.risk_level === 'High' && '🔴'}
              {rainfall.risk_level === 'Moderate' && '🟡'}
              {rainfall.risk_level === 'Low' && '🟢'}
            </span>
            <span className="risk-text">{rainfall.risk_level} Risk</span>
          </div>
        </div>
      </div>

      {/* Rainfall Details */}
      <div className="rainfall-details">
        <div className="detail-row">
          <div className="detail-label">📈 Probability</div>
          <div className="detail-value" style={{ color: getRiskColor(rainfall.probability_percent) }}>
            {rainfall.probability_percent}%
          </div>
        </div>
        <div className="detail-row">
          <div className="detail-label">💧 Est. Amount</div>
          <div className="detail-value">{rainfall.estimated_amount_mm.toFixed(2)} mm</div>
        </div>
        <div className="detail-row">
          <div className="detail-label">📊 Category</div>
          <div className="detail-value" style={{ color: getRiskColor2(rainfall.classification) }}>
            {rainfall.classification}
          </div>
        </div>
        <div className="detail-row">
          <div className="detail-label">⚠️ Alert</div>
          <div className="detail-value">{rainfall.risk_level}</div>
        </div>
      </div>

      {/* Category Explanation */}
      <div className="category-legend">
        <h4>Rain Categories:</h4>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-label">No Rain</span>
            <span className="legend-range">0 mm</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">Light Rain</span>
            <span className="legend-range">0-5 mm</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">Moderate Rain</span>
            <span className="legend-range">5-20 mm</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">Heavy Rain</span>
            <span className="legend-range">20-50 mm</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">Very Heavy Rain</span>
            <span className="legend-range">>50 mm</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RainfallPrediction;
