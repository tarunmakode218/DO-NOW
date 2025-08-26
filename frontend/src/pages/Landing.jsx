// src/pages/Landing.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/bgimage3.png';

const Landing = () => {
  const navigate = useNavigate();

  return (
  <div
      className="glowing-border-wrapper glowing-border"
      style={{ ...styles.wrapper, backgroundImage: `url(${bgImage})` }}
    >
      <div style={styles.content}>
        {/* Title */}
        <div style={styles.titleWrapper}>
          <h1 style={styles.titleMain}>DoNow</h1>
          <h1 style={styles.titleShadow}>DoNow</h1>
        </div>

        {/* Tagline */}
        <p style={styles.tagline}>Get work done, before it gets you.</p>

        {/* Buttons */}
        <div style={styles.buttons}>
          <button
            className="signup-btn"
            style={styles.btnPrimary}
            onClick={() => navigate("/register")}
          >
            Sign Up
          </button>
          <button
            className="login-btn"
            style={styles.btnSecondary}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: '100vh',
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: '#fff',
    fontFamily: "'Orbitron', sans-serif",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backdropFilter: 'brightness(0.6) blur(2px)',
  },
  content: {
    textAlign: 'center',
  },
  titleWrapper: {
    position: 'relative',
    display: 'inline-block',
    textAlign: 'left',
    marginBottom: '20px',
  },
titleMain: {
  fontSize: '8rem',
  color: '#ffffff',
  fontFamily: "'Mangold', sans-serif",
  zIndex: 2,
  position: 'relative',
  animation: 'slideFadeIn 1s ease-out forwards',
},

titleShadow: {
  position: 'absolute',
  top: '5px',
  left: '5px',
  fontSize: '10rem',
  color: 'transparent',
  WebkitTextStroke: '1px #aaaaaa',
  opacity: 0.3,
  zIndex: 1,
  animation: 'slideFadeIn 1.4s ease-out forwards',
},


  tagline: {
    fontSize: '1.3rem',
    color: '#999',
    marginBottom: '30px',
  },
  buttons: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
  },
  
btnPrimary: {
  backgroundColor: '#fff',          // white background
  color: 'black',                   // black text
  padding: '15px 30px',
  fontSize: '1rem',
  fontWeight: 'bold',
  borderRadius: '20px',
  border: '1px solid hsla(286, 22%, 85%, 1.00)',
  cursor: 'pointer',
  boxShadow: '0 0 10px rgba(7, 8, 8, 1)',
  transition: 'all 0.3s ease-in-out',
  animation: 'glowPrimary 2s infinite alternate',
},

btnSecondary: {
  backgroundColor: 'black',         // black background
  color: 'white',                   // white text
  padding: '15px 30px',
  fontSize: '1rem',
  fontWeight: 'bold',
  borderRadius: '20px',
  border: '1px solid hsla(286, 22%, 85%, 1.00)',
  cursor: 'pointer',
  boxShadow: '0 0 10px #0e0d0fff',
  transition: 'all 0.3s ease-in-out',
  animation: 'glowSecondary 2s infinite alternate',
},
};
export default Landing;