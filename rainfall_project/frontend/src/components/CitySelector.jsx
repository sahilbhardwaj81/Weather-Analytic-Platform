import React, { useState, useEffect } from 'react';

function CitySelector({ selectedCity, onCityChange, loading }) {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/cities');
        if (response.ok) {
          const data = await response.json();
          setCities(data);
        }
      } catch (err) {
        console.error('Error fetching cities:', err);
        setCities(['Delhi', 'Mumbai', 'Bengaluru', 'London', 'Dubai']);
      }
    };
    fetchCities();
  }, []);

  return (
    <div className="city-selector">
      <h2>📍 Select City</h2>
      <select 
        value={selectedCity} 
        onChange={(e) => onCityChange(e.target.value)}
        disabled={loading}
        className="city-dropdown"
      >
        {cities.map(city => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      <div className="city-grid">
        {cities.map(city => (
          <button
            key={city}
            className={`city-btn ${selectedCity === city ? 'active' : ''}`}
            onClick={() => onCityChange(city)}
            disabled={loading}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CitySelector;
