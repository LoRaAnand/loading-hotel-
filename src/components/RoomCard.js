import React, { useState } from 'react';
import Payment from './Payment';

function RoomCard({ room }) {
  const [isBooked, setIsBooked] = useState(room.status === 'booked');
  const [showPayment, setShowPayment] = useState(false);

  const handleBooking = () => {
    if (!isBooked) {
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = () => {
    setIsBooked(true);
    setShowPayment(false);
  };

  return (
    <div className="room-card">
      <img src={room.image} alt={room.type} className="room-image" />
      <div className="room-details">
        <h3>{room.type}</h3>
        <p>City: {room.city}</p>
        <p>Room No: {room.roomNumber}</p>
        <p>Status: <span className={isBooked ? 'booked' : 'available'}>{isBooked ? 'booked' : 'available'}</span></p>
        <p>Price: ₹{room.price}</p>
        <button
          className={`book-btn ${isBooked ? 'disabled' : ''}`}
          onClick={handleBooking}
          disabled={isBooked}
        >
          {isBooked ? 'Booked' : 'Book Now'}
        </button>
      </div>

      {showPayment && <Payment room={room} onSuccess={handlePaymentSuccess} onClose={() => setShowPayment(false)} />}
    </div>
  );
}

export default RoomCard;
