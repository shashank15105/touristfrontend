// /src/data/zones.js

// Define geo-fenced zones with coordinates, radius (meters), type (safe/risky), and tips
export const zones = [
  {
    id: 'zone1',
    name: 'Bengaluru Palace Safe Zone',
    center: { lat: 12.9716, lng: 77.5946 }, // latitude and longitude for center
    radius: 500, // radius in meters for the zone boundary
    type: 'safe',
    tips: 'This is a tourist-friendly safe area with police patrols.',
  },
  {
    id: 'zone2',
    name: 'Risky Zone XYZ',
    center: { lat: 12.9850, lng: 77.5800 },
    radius: 300,
    type: 'risky',
    tips: 'Avoid traveling here alone at night due to higher theft incidents.',
  },
];

// Define ongoing incident alerts with severity and messages
export const incidentAlerts = [
  {
    id: 'alert1',
    message: 'Heavy rains expected near Central Bangalore areas.',
    severity: 'warning', // can be 'info', 'warning', 'danger'
    timestamp: Date.now(),
  },
  {
    id: 'alert2',
    message: 'Road blocks near MG Road due to a public event.',
    severity: 'info',
    timestamp: Date.now(),
  },
];
