import React from 'react';
import LanguageSelector from '../LanguageSelector/LanguageSelector';

export default function Header() {
  return (
    <header>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <LanguageSelector />
      </div>
      <h1>Smart Tourist Safety Monitoring System</h1>
      {/* Rest of your header code */}
    </header>
  );
}
