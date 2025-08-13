import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LogoutButton() {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="logout-btn"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate('/login')}
    >
      Logout
      {hovered && <div className="logout-confirm">Are you sure to logout</div>}
    </div>
  );
}

export default LogoutButton;
