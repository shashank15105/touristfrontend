import React, { useState, useEffect } from 'react';

function UserLocation() {
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    const success = (pos) => {
      const { latitude, longitude } = pos.coords;
      setLocation({ lat: latitude, lng: longitude });
      setError(null);
    };

    const failure = (err) => {
      setError(`Error: ${err.message}`);
    };

    const watcher = navigator.geolocation.watchPosition(success, failure, {
      enableHighAccuracy: true,
      maximumAge: 10000,
      timeout: 5000,
    });

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  const containerStyle = {
    margin: '24px auto',
  
    padding: '20px 28px',
    backgroundColor: '#4f46e5', // Indigo-600 shade for accent
    borderRadius: '16px',
    boxShadow: '0 14px 28px rgba(79, 70, 229, 0.3)',
    maxWidth: '440px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: '#f0f0f7', // Light text on dark background
    textAlign: 'center',
    userSelect: 'none',
  };

  const titleStyle = {
    marginBottom: '14px',
    fontSize: '1.25rem',
    fontWeight: '700',
  };

  const coordStyle = {
    margin: '8px 0',
    fontSize: '1.07rem',
    fontWeight: '600',
    letterSpacing: '0.02em',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: '8px 14px',
    borderRadius: '10px',
    boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.1)',
  };

  const errorStyle = {
    color: '#f87171', // Red-400 shade
    fontWeight: '700',
    fontSize: '1rem',
    padding: '16px 24px',
    backgroundColor: '#fef2f2', // Light red background
    borderRadius: '14px',
    maxWidth: '440px',
    margin: '24px auto',
    textAlign: 'center',
    boxShadow: '0 8px 18px rgba(248, 113, 113, 0.2)',
  };

  if (error) return <p style={errorStyle}>{error}</p>;

  if (location.lat && location.lng) {
    return (
      <div style={containerStyle} aria-live="polite">
        <h4 style={titleStyle}>Your Current Location</h4>
        <p style={coordStyle} aria-label={`Latitude: ${location.lat.toFixed(5)}`}>
          Latitude: {location.lat.toFixed(5)}
        </p>
        <p style={coordStyle} aria-label={`Longitude: ${location.lng.toFixed(5)}`}>
          Longitude: {location.lng.toFixed(5)}
        </p>
      </div>
    );
  }

  return (
    <p style={{ fontSize: '1rem', color: '#777', maxWidth: '440px', margin: '24px auto', textAlign: 'center' }}>
      Fetching location…
    </p>
  );
}

export default UserLocation;
