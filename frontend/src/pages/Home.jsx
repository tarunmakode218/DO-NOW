import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import bgImage from '../assets/bgimage3.png';

const Home = () => {
  const navigate = useNavigate();
  const [task, setTask] = useState('');
  const [deadline, setDeadline] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // 🛡️ Protect Route
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
      navigate('/login');
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task || !deadline) {
      alert("Please fill both fields");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div style={{ ...styles.wrapper, backgroundImage: `url(${bgImage})` }}>
      <Navbar />
      <div style={{ ...styles.formBox, marginTop: submitted ? '60px' : '150px' }}>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Task..."
            style={styles.input}
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <input
            type="datetime-local"
            style={styles.input}
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
          <button type="submit" style={styles.button}>Submit</button>
        </form>

        {submitted && (
          <div style={styles.response}>
            <p>📝 <b>Task:</b> {task}</p>
            <p>📅 <b>Deadline:</b> {new Date(deadline).toLocaleString()}</p>
            <p>✅ Task added successfully! Focus mode: ON 🚀</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: '100vh',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backdropFilter: 'brightness(0.6) blur(2px)',
    color: '#fff',
    fontFamily: "'Orbitron', sans-serif",
  },
  formBox: {
    width: '90%',
    maxWidth: '500px',
    margin: 'auto',
    padding: '30px',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: '12px',
    boxShadow: '0 0 20px #00f7ff',
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '2px solid #00f7ff',
    backgroundColor: '#000',
    color: '#fff',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #00ffff, #007bff)',
    color: '#000',
    fontWeight: 'bold',
    fontSize: '1rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 0 15px #00f7ff',
    transition: '0.3s',
  },
  response: {
    marginTop: '20px',
    padding: '20px',
    border: '2px dashed #00f7ff',
    borderRadius: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    fontSize: '1rem',
    lineHeight: '1.6',
  }
};

export default Home;

