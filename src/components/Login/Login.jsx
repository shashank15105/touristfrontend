import React, { useState } from 'react';
import styles from './Login.module.css';

export default function Login({ onLogin, onRegister }) {
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Registration states
  const [regName, setRegName] = useState('');
  const [regAge, setRegAge] = useState('');
  const [regHotel, setRegHotel] = useState('');
  const [regUser, setRegUser] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Demo authentication logic
  const handleLogin = (e) => {
    e.preventDefault();
    if (user === 'tourist' && password === '1234') {
      onLogin({ name: "John Doe", age: 30, hotel: "Test Hotel", user });
    } else {
      setError('Invalid username or password');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (regName && regAge && regHotel && regUser && regPassword) {
      onRegister({
        name: regName,
        age: regAge,
        hotel: regHotel,
        user: regUser,
      });
      setShowRegister(false);
      // Optionally reset fields here
    } else {
      setError('Please fill all registration fields.');
    }
  };

  return (
    <div className={styles.loginBg}>
      <div className={styles.loginContainer}>
        <div className={styles.avatar}>
          <span role="img" aria-label="lock" style={{ fontSize: '3rem' }}>🔒</span>
        </div>
        <h2 className={styles.title}>Smart Tourist Login</h2>
        {showRegister ? (
          <form className={styles.form} onSubmit={handleRegister}>
            <input
              className={styles.input}
              type="text"
              placeholder="Name"
              value={regName}
              onChange={e => setRegName(e.target.value)}
              required
            />
            <input
              className={styles.input}
              type="number"
              placeholder="Age"
              value={regAge}
              onChange={e => setRegAge(e.target.value)}
              required
            />
            <input
              className={styles.input}
              type="text"
              placeholder="Hotel Name"
              value={regHotel}
              onChange={e => setRegHotel(e.target.value)}
              required
            />
            <input
              className={styles.input}
              type="text"
              placeholder="Username"
              value={regUser}
              onChange={e => setRegUser(e.target.value)}
              required
            />
            <input
              className={styles.input}
              type="password"
              placeholder="Password"
              value={regPassword}
              onChange={e => setRegPassword(e.target.value)}
              required
            />
            <button className={styles.button} type="submit">Register</button>
            <button
              type="button"
              className={styles.linkButton}
              onClick={() => {
                setShowRegister(false);
                setError('');
              }}
            >
              Back to Login
            </button>
          </form>
        ) : (
          <>
            <form className={styles.form} onSubmit={handleLogin}>
              <input
                className={styles.input}
                type="text"
                placeholder="Username"
                value={user}
                autoFocus
                onChange={e => setUser(e.target.value)}
              />
              <input
                className={styles.input}
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button className={styles.button} type="submit">Login</button>
            </form>
            <button
              type="button"
              className={styles.linkButton}
              onClick={() => {
                setShowRegister(true);
                setError('');
              }}
            >
              Register New User
            </button>
          </>
        )}
        {error && <div className={styles.error}>{error}</div>}
      </div>
    </div>
  );
}
