// src/components/SearchBar.js
import React from 'react';
import stateCityData from '../data/stateCityData';

function SearchBar({ filters, setFilters }) {
  const handleStateChange = (e) => {
    const selectedState = e.target.value;
    setFilters({ ...filters, state: selectedState, city: '' });
  };

  const handleCityChange = (e) => {
    setFilters({ ...filters, city: e.target.value });
  };

  const handleRoomTypeChange = (e) => {
    setFilters({ ...filters, acType: e.target.value });
  };

  const handleCheckInChange = (e) => {
    setFilters({ ...filters, checkIn: e.target.value });
  };

  const handleCheckOutChange = (e) => {
    setFilters({ ...filters, checkOut: e.target.value });
  };

  return (
    <div className="search-bar">
      <label>State:</label>
      <select value={filters.state} onChange={handleStateChange}>
        <option value="">Select State</option>
        {Object.keys(stateCityData).map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      <label>City:</label>
      <select
        value={filters.city}
        onChange={handleCityChange}
        disabled={!filters.state}
      >
        <option value="">Select City</option>
        {filters.state &&
          stateCityData[filters.state].map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
      </select>

      <label>Room Type:</label>
      <select value={filters.acType} onChange={handleRoomTypeChange}>
        <option value="">All</option>
        <option value="AC">AC</option>
        <option value="non-AC">Non-AC</option>
      </select>

      <label>Check-in:</label>
      <input type="date" value={filters.checkIn} onChange={handleCheckInChange} />

      <label>Check-out:</label>
      <input type="date" value={filters.checkOut} onChange={handleCheckOutChange} />
    </div>
  );
}

export default SearchBar;
