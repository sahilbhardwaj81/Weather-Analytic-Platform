import React, { useState } from 'react';

function AlertsPanel({ alerts }) {
  const [dismissed, setDismissed] = useState(new Set());

  const getSeverityColor = (severity) => {
    const colorMap = {
      high: '#e74c3c',
      medium: '#f39c12',
      low: '#3498db'
    };
    return colorMap[severity] || '#95a5a6';
  };

  const dismissAlert = (index) => {
    const newDismissed = new Set(dismissed);
    newDismissed.add(index);
    setDismissed(newDismissed);
  };

  const activeAlerts = alerts.filter((_, index) => !dismissed.has(index));

  if (activeAlerts.length === 0) return null;

  return (
    <div className="alerts-panel">
      <div className="alerts-header">
        <h3>⚠️ Active Alerts ({activeAlerts.length})</h3>
      </div>
      <div className="alerts-list">
        {activeAlerts.map((alert, index) => (
          <div 
            key={index} 
            className="alert-item"
            style={{ borderLeftColor: getSeverityColor(alert.severity) }}
          >
            <div className="alert-content">
              <div className="alert-message">{alert.message}</div>
              <span className={`alert-severity severity-${alert.severity}`}>
                {alert.severity.toUpperCase()}
              </span>
            </div>
            <button 
              className="alert-dismiss"
              onClick={() => dismissAlert(index)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlertsPanel;
