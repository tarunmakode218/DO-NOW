import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import bgImage from '../assets/bgimage3.png';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    country: '',
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/register", form);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div
      className="glowing-border-wrapper glowing-border"
      style={{ backgroundImage: `url(${bgImage})`, height: "100vh", backgroundSize: "cover", backgroundPosition: "center", display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <form style={styles.glassBox} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Create Your Account</h2>

        {['name', 'age', 'email', 'country', 'username', 'password'].map((field) => (
          <input
            key={field}
            type={field === 'password' ? 'password' : 'text'}
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            style={styles.input}
            required
          />
        ))}

       <button type="submit" style={styles.button} className="register-btn">Register</button>

      </form>
    </div>
  );
};

const styles = {
  glassBox: {
    backdropFilter: 'blur(12px)',
    background: 'rgba(15, 14, 14, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '16px',
    padding: '25px',
    width: '90%',
    maxWidth: '420px',
    color: '#fff',
    boxShadow: '0 0 20px rgba(120, 114, 114, 0.4)',
    zIndex: 2,
  },
  title: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '20px',
    fontFamily: "'Orbitron', sans-serif",
    color: 'hsla(180, 25%, 85%, 1.00)',
    textShadow: '0 0 10px #0a0b0bff',
  },
  input: {
    width: '100%',
    padding: '8px',
    marginBottom: '12px',
    borderRadius: '8px',
    border: '1.5px solid hsla(187, 17%, 91%, 1.00)',
    fontSize: '1rem',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: '#fff',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: 'hsla(185, 27%, 91%, 1.00)',
    border: 'none',
    color: '#000',
    fontWeight: 'bold',
    borderRadius: '10px',
    fontSize: '1rem',
    cursor: 'pointer',
    boxShadow: '0 0 10px #191c1cff, 0 0 20px #080f10ff',
    transition: 'transform 0.3s',
  },
};


export default Register;