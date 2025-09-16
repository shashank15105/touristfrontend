import React, { useState } from 'react';

export default function EmergencyButton({ onEmergency }) {
  const [pressed, setPressed] = useState(false);

  const handleClick = () => {
    if (!pressed) {
      setPressed(true);
      onEmergency();
      setTimeout(() => setPressed(false), 3000);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={pressed}
      aria-label="Emergency Panic Button"
      style={{
        position: 'fixed',
        bottom: 28,         // 28px from bottom
        right: 28,          // 28px from right
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: pressed ? '#dc2626' : 'red', // darker red when pressed
        color: 'white',
        fontWeight: 'bold',
        fontSize: '1.3rem',
        border: 'none',
        boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
        cursor: pressed ? 'not-allowed' : 'pointer',
        opacity: pressed ? 0.7 : 1,
        transition: 'background-color 0.3s ease, opacity 0.3s ease',
        zIndex: 1000,
      }}
    >
      SOS
    </button>
  );
}
