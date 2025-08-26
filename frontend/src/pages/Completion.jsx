import React, { useState, useEffect } from 'react';
import bgImage from '../assets/bgimage3.png';
import Navbar from '../components/Navbar';

const Completion = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Frontend UI completed ✅' },
    { id: 2, title: 'Navbar hover effect done ✅' },
    { id: 3, title: 'Login/Register flow added ✅' },
  ]);

  const [streak, setStreak] = useState(5); // Example streak: 5 days

  const handleRemove = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={{ ...styles.page, backgroundImage: `url(${bgImage})` }}>
      <Navbar />
      <div className="glow-wrapper" style={styles.container}>
        <h1 style={styles.title}>🎯 Your Streak: <span style={{ color: '#00f7ff' }}>{streak} Days</span></h1>
        <p style={styles.tagline}>🔥 Keep hustling! You're leveling up your future. 💻</p>

        <div style={styles.taskList}>
          {tasks.map((task) => (
            <div key={task.id} style={styles.taskCard}>
              <span>{task.title}</span>
              <button onClick={() => handleRemove(task.id)} style={styles.removeBtn}>Remove</button>
            </div>
          ))}
          {tasks.length === 0 && <p style={{ color: '#ccc' }}>No completed tasks left 🎉</p>}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '5px 20px',
    color: '#fff',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '16px',
    backdropFilter: 'blur(8px)',
    padding: '30px',
    boxShadow: '0 0 20px rgba(0,255,255,0.2)',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    textAlign: 'center',
  },
  tagline: {
    textAlign: 'center',
    color: '#ccc',
    marginBottom: '30px',
    fontStyle: 'italic',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  taskCard: {
    background: 'rgba(255,255,255,0.08)',
    borderRadius: '10px',
    padding: '15px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid #00f7ff',
  },
  removeBtn: {
    background: '#ff4d4d',
    border: 'none',
    padding: '8px 14px',
    color: '#fff',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default Completion;

