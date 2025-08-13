import React from 'react';

function Payment({ room, onSuccess, onClose }) {
  const handlePay = () => {
    alert(`Payment Successful for Room ${room.roomNumber}`);
    onSuccess(); // Mark room as booked
  };

  return (
    <div className="payment-popup">
      <div className="payment-box">
        <h3>Payment for Room {room.roomNumber}</h3>
        <p>Amount: ₹{room.price}</p>
        <button onClick={handlePay}>Pay Now</button>
        <button className="cancel-btn" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

export default Payment;
