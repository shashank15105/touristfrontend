import React, { useState, useEffect } from 'react';
import { zones, incidentAlerts } from '../../data/zones';
import styles from './ZoneAlerts.module.css';

function getDistanceMeters(lat1, lng1, lat2, lng2) {
  function toRad(x) {
    return (x * Math.PI) / 180;
  }
  const R = 6378137; // Earth radius in meters
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function ZoneAlerts() {
  const [userLocation, setUserLocation] = useState(null);
  const [currentZone, setCurrentZone] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        for (let zone of zones) {
          const dist = getDistanceMeters(latitude, longitude, zone.center.lat, zone.center.lng);
          if (dist <= zone.radius) {
            setCurrentZone(zone);
            return;
          }
        }
        setCurrentZone(null);
      },
      (err) => console.error(err),
      { enableHighAccuracy: true, distanceFilter: 10 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <div className={styles.container}>
      {currentZone ? (
        <div
          className={currentZone.type === 'safe' ? styles.safeZone : styles.riskyZone}
        >
          <h3>{currentZone.name}</h3>
          <p>{currentZone.tips}</p>
        </div>
      ) : (
        <p>No zone alerts currently.</p>
      )}

      <div className={styles.incidentAlerts}>
        <h4>Current Incident Alerts</h4>
        {incidentAlerts.map((alert) => (
          <div key={alert.id} className={`${styles.alert} ${styles[alert.severity]}`}>
            {alert.message}
          </div>
        ))}
      </div>
    </div>
  );
}
