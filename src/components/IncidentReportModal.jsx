import React, { useState } from 'react';

export default function IncidentReportModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    type: '',
    description: '',
    mediaFiles: [],
  });

  const [previewUrls, setPreviewUrls] = useState([]);

  const incidentTypes = ['Theft', 'Harassment', 'Medical Emergency', 'Accident', 'Other'];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, mediaFiles: files });

    const urls = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(urls);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.25)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 3000,
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'linear-gradient(135deg, #4f46e5 65%, #6366f1 100%)',
        color: 'white',
        padding: '26px 36px',
        borderRadius: '18px',
        width: '370px',
        boxShadow: '0 8px 32px rgba(63,81,181,0.13)',
      }}>
        <h2 style={{ fontWeight: 'bold', marginBottom: '18px', color: 'white' }}>Report an Incident</h2>

        <label style={{ fontWeight: 500 }}>
          Incident Type:<br />
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            required
            style={{
              marginTop: '4px',
              marginBottom: '14px',
              width: '100%',
              padding: '7px 6px',
              borderRadius: '7px',
              border: 'none',
              background: 'rgba(255,255,255,0.15)',
              color: '#111',
              fontWeight: 500,
            }}
          >
            <option value="" disabled>Select type</option>
            {incidentTypes.map(type => (
              <option value={type} key={type}>{type}</option>
            ))}
          </select>
        </label>

        <label style={{ fontWeight: 500 }}>
          Description:<br />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Briefly describe the incident"
            rows={4}
            required
            style={{
              marginTop: '4px',
              marginBottom: '14px',
              width: '100%',
              padding: '7px 6px',
              borderRadius: '7px',
              border: 'none',
              background: 'rgba(255,255,255,0.18)',
              color: '#111',
              fontWeight: 500,
            }}
          />
        </label>

        <label style={{ fontWeight: 500 }}>
          Upload Photos/Videos:<br />
          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileChange}
            style={{
              marginTop: '6px',
              marginBottom: '14px',
            }}
          />
        </label>

        <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {previewUrls.map((url, i) => (
            <div key={i} style={{ width: '70px', height: '70px', overflow: 'hidden', borderRadius: '6px', border: '2px solid #8b5cf6' }}>
              {url.match(/\.(mp4|webm|ogg)$/) ? (
                <video src={url} width="70" height="70" muted preload="metadata" />
              ) : (
                <img src={url} alt={`preview-${i}`} width="70" height="70" />
              )}
            </div>
          ))}
        </div>

        <br />
        <button type="submit" style={{
          marginRight: '12px',
          padding: '7px 18px',
          borderRadius: '7px',
          background: '#22c55e',
          color: 'white',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          fontSize: '1rem',
        }}>Submit</button>
        <button type="button" onClick={onClose} style={{
          padding: '7px 18px',
          borderRadius: '7px',
          background: 'rgba(255,255,255,0.25)',
          color: 'white',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          fontSize: '1rem',
        }}>Cancel</button>
      </form>
    </div>
  );
}
