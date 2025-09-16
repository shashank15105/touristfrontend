import React, { useState } from 'react';
import styles from './App.module.css';

import Login from './components/Login/Login';
import ZoneAlerts from './components/ZoneAlerts/ZoneAlerts';
import Header from './components/Header/Header.jsx';
import TouristIDCard from './components/TouristIDCard/TouristIDCard.jsx';
import SafetyScore from './components/SafetyScore/SafetyScore.jsx';
import EmergencyButton from './components/EmergencyButton/EmergencyButton.jsx';
import ProfileEditModal from './components/ProfileEditModal';
import IncidentReportModal from './components/IncidentReportModal';

function App() {
  const [userInfo, setUserInfo] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [showIncidentModal, setShowIncidentModal] = useState(false);

  const safetyScore = 75;

  const handleEmergency = () => {
    alert('Emergency alert sent to authorities and contacts!');
  };

  const handleProfileSave = (updatedInfo) => {
    setUserInfo({ ...userInfo, ...updatedInfo });
  };

  const handleIncidentSubmit = (report) => {
    console.log('Incident report submitted:', report);
    setShowIncidentModal(false);
  };

  if (!userInfo) {
    return (
      <Login onLogin={setUserInfo} onRegister={setUserInfo} />
    );
  }

  return (
    <div className={styles.appContainer}>
      <Header />

      <TouristIDCard
        tourist={userInfo}
        onEditProfile={() => setShowEditModal(true)}
      />

      <SafetyScore score={safetyScore} />
      <ZoneAlerts />

      {/* Report Incident Button, positioned above SOS button */}
      <button
        onClick={() => setShowIncidentModal(true)}
        style={{
          position: 'fixed',
          bottom: 110,  // 110px from bottom, above SOS 28px
          right: 28,
          padding: '12px 20px',
          fontWeight: 'bold',
          backgroundColor: '#f87171',
          color: 'white',
          borderRadius: '10px',
          border: 'none',
          cursor: 'pointer',
          zIndex: 1010,
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        }}
      >
        Report Incident
      </button>

      <EmergencyButton onEmergency={handleEmergency} />

      {showEditModal && (
        <ProfileEditModal
          userInfo={userInfo}
          onClose={() => setShowEditModal(false)}
          onSave={handleProfileSave}
        />
      )}

      {showIncidentModal && (
        <IncidentReportModal
          onClose={() => setShowIncidentModal(false)}
          onSubmit={handleIncidentSubmit}
        />
      )}
    </div>
  );
}

export default App;
