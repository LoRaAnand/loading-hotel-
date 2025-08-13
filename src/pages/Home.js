import React, { useState } from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import GuestSelector from '../components/GuestSelector';
import RoomCard from '../components/RoomCard';
import roomData from '../data/roomData';
import '../app.css';

function Home() {
  const [filters, setFilters] = useState({
    state: '',
    city: '',
    acType: '',
    checkIn: '',
    checkOut: '',
    guests: { adults: 1, children: 0 }
  });

  // ✅ Apply all filters: state, city, room type
  const filteredRooms = roomData.filter(room =>
    (!filters.state || room.state === filters.state) &&
    (!filters.city || room.city === filters.city) &&
    (!filters.acType || room.type.toLowerCase().includes(filters.acType.toLowerCase()))
  );

  return (
    <div className="home-container" style={{ 
      backgroundImage: 'url("/images/hotel-bg.jpg")', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center', 
      minHeight: '100vh' 
    }}>
      <Header />
      
      <div className="filters">
        <SearchBar filters={filters} setFilters={setFilters} />
        <GuestSelector filters={filters} setFilters={setFilters} />
      </div>

      <div className="room-list">
        {filteredRooms.length > 0 ? (
          filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))
        ) : (
          <p style={{ color: 'white', textAlign: 'center' }}>No rooms match your filters.</p>
        )}
      </div>

      <footer className="footer">
        <h3>Contact Us</h3>
        <p>📍 Loading Hotel, MG Road, Bengaluru, Karnataka</p>
        <p>📞 +91-9876543210 | ✉️ contact@loadinghotel.in</p>
      </footer>
    </div>
  );
}

export default Home;
