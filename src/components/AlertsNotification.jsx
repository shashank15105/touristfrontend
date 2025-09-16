import React, { useState, useEffect } from 'react';

function AlertsNotification({ fetchAlerts }) {
  const [alerts, setAlerts] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState(null);

  // Poll alerts every 30 seconds (adjust as needed)
  useEffect(() => {
    let intervalId;

    async function updateAlerts() {
      try {
        const newAlerts = await fetchAlerts();
        setAlerts(newAlerts);

        const unread = newAlerts.filter(alert => !alert.read).length;
        setUnreadCount(unread);
        setError(null);
      } catch (e) {
        setError('Failed to fetch alerts');
      }
    }

    updateAlerts();
    intervalId = setInterval(updateAlerts, 30000);

    return () => clearInterval(intervalId);
  }, [fetchAlerts]);

  // Mark all as read (for demonstration; extend as needed)
  const markAllRead = () => {
    const updated = alerts.map(a => ({ ...a, read: true }));
    setAlerts(updated);
    setUnreadCount(0);

    // You may want to call backend API to persist this change
  };

  return (
    <div style={{ position: 'relative', marginLeft: '20px' }}>
      <button 
        onClick={() => setShowDropdown(prev => !prev)}
        aria-label="Toggle alerts"
        style={{
          position: 'relative',
          fontSize: '1.5rem',
          cursor: 'pointer',
          background: 'none',
          border: 'none',
          color: unreadCount > 0 ? '#e5383b' : '#fff',
        }}
      >
        🔔
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: 0,
            right: 0,
            backgroundColor: '#e5383b',
            color: 'white',
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            fontSize: '12px',
            textAlign: 'center',
            lineHeight: '18px'
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div style={{
          position: 'absolute',
          top: '36px',
          right: 0,
          width: '320px',
          maxHeight: '300px',
          overflowY: 'auto',
          backgroundColor: '#fff',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          borderRadius: '8px',
          zIndex: 1000,
          padding: '10px',
          color: '#333',
        }}>
          <div style={{ fontWeight: '700', marginBottom: '8px' }}>
            Incident Alerts
            <button onClick={markAllRead} style={{ float:'right', fontSize: '0.9rem', cursor: 'pointer', border: 'none', background: 'none', color: '#0077ff' }}>
              Mark all read
            </button>
          </div>

          {error && <div style={{ color: 'red', marginBottom: '8px' }}>{error}</div>}

          {alerts.length === 0 ? (
            <div>No current alerts</div>
          ) : (
            alerts.map(alert => (
              <div
                key={alert.id}
                style={{
                  padding: '10px',
                  marginBottom: '8px',
                  backgroundColor: alert.read ? '#f0f0f0' : '#ffdede',
                  borderLeft: alert.read ? '3px solid #ccc' : '3px solid #e5383b',
                  cursor: 'default',
                }}
              >
                <div style={{ fontWeight: '600' }}>{alert.title}</div>
                <div style={{ fontSize: '0.9rem', color: '#555' }}>{alert.description}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default AlertsNotification;
