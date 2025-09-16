import React, { useState } from 'react';

export default function ProfileEditModal({ userInfo, onClose, onSave }) {
  const [form, setForm] = useState({
    name: userInfo.name || '',
    age: userInfo.age || '',
    hotel: userInfo.hotel || '',
    phone: userInfo.phone || '',
    bloodGroup: userInfo.bloodGroup || '',
    allergies: userInfo.allergies || '',
    preferences: userInfo.preferences || '',
  });

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form); // send updated info to parent
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.25)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 2000
    }}>
      <form onSubmit={handleSubmit}
        style={{
          background: 'white',
          borderRadius: '18px',
          padding: '28px 36px',
          minWidth: '320px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
        }}>
        <h2 style={{ marginBottom: '18px' }}>Edit Profile & Settings</h2>
        
        <label>
          Name:<br/>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </label><br/><br/>

        <label>
          Age:<br/>
          <input type="number" name="age" value={form.age} onChange={handleChange} required />
        </label><br/><br/>

        <label>
          Hotel:<br/>
          <input type="text" name="hotel" value={form.hotel} onChange={handleChange} />
        </label><br/><br/>

        <label>
          Phone:<br/>
          <input type="text" name="phone" value={form.phone} onChange={handleChange} />
        </label><br/><br/>

        <label>
          Blood Group:<br/>
          <input type="text" name="bloodGroup" value={form.bloodGroup} onChange={handleChange} />
        </label><br/><br/>

        <label>
          Allergies:<br/>
          <input type="text" name="allergies" value={form.allergies} onChange={handleChange} />
        </label><br/><br/>

        <label>
          Preferences:<br/>
          <textarea name="preferences" value={form.preferences} onChange={handleChange} />
        </label><br/><br/>

        <button type="submit" style={{marginRight: '12px'}}>Save</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}
