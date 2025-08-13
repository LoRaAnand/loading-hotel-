import React from 'react';

function GuestSelector({ filters, setFilters }) {
  return (
    <div className="guest-selector">
      <label>Adults:</label>
      <input
        type="number"
        min="1"
        value={filters.guests.adults}
        onChange={e => setFilters({ ...filters, guests: { ...filters.guests, adults: +e.target.value } })}
      />
      <label>Children:</label>
      <input
        type="number"
        min="0"
        value={filters.guests.children}
        onChange={e => setFilters({ ...filters, guests: { ...filters.guests, children: +e.target.value } })}
      />
    </div>
  );
}

export default GuestSelector;
