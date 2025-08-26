// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import bgImage from '../assets/bgimage3.png';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Please fill in all fields.");
//       return;
//     }

//     // ✅ Save login state
//     localStorage.setItem("isLoggedIn", "true");

//     alert("✅ Logged in successfully");
//     navigate("/dashboard");
//   };

//   return (
//     <div style={{ ...styles.wrapper, backgroundImage: `url(${bgImage})` }}>
//       <div style={styles.glassBox}>
//         <h2 style={styles.heading}>Welcome Back 👋</h2>
//         <form onSubmit={handleLogin}>
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             style={styles.input}
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={styles.input}
//             required
//           />
//           <button type="submit" className="login-btn" style={styles.button}>
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   wrapper: {
//     height: '100vh',
//     backgroundImage: `url(${bgImage})`,
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
//     backgroundRepeat: 'no-repeat',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backdropFilter: 'brightness(0.5)',
//   },

//   glassBox: {
//     backdropFilter: 'blur(12px)',
//     background: 'rgba(255, 255, 255, 0.08)',
//     border: '1px solid rgba(255, 255, 255, 0.2)',
//     borderRadius: '16px',
//     padding: '40px',
//     width: '90%',
//     maxWidth: '400px',
//     color: '#fff',
//     boxShadow: '0 0 20px rgba(0,0,0,0.4)',
//   },

//   heading: {
//     textAlign: 'center',
//     fontSize: '2rem',
//     marginBottom: '20px',
//     color: '#00f7ff',
//     textShadow: '0 0 10px #00f7ff',
//   },

//   input: {
//     width: '100%',
//     padding: '12px',
//     marginBottom: '15px',
//     borderRadius: '8px',
//     border: '1px solid #444',
//     fontSize: '1rem',
//     backgroundColor: 'rgba(255,255,255,0.05)',
//     color: '#fff',
//     outline: 'none',
//   },

//   button: {
//     width: '100%',
//     padding: '12px',
//     backgroundColor: '#00f7ff',
//     border: 'none',
//     color: '#000',
//     fontWeight: 'bold',
//     borderRadius: '5px',
//     fontSize: '1rem',
//     cursor: 'pointer',
//     boxShadow: '0 0 10px #00f7ff, 0 0 20px #00e0ff',
//     transition: 'transform 0.3s',
//   },
// };

// export default Login;

// src/pages/Login.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // ✅ Import axios
import bgImage from '../assets/bgimage3.png';
import '../index.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      alert(res.data.message);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div
      className="glowing-border-wrapper glowing-border"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div style={styles.glassBox}>
        <h2 style={styles.heading}>Welcome Back 👋</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" className="login-btn" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  glassBox: {
    background: 'rgba(0, 0, 0, 0.65)',
    padding: '40px',
    borderRadius: '12px',
    maxWidth: '400px',
    width: '90%',
    boxShadow: '0 0 30px #474c4cff',
    backdropFilter: 'blur(6px)',
    margin: 'auto',
    marginTop: '100px',
  },
  heading: {
    color: 'hsla(182, 30%, 82%, 1.00)',
    textAlign: 'center',
    fontFamily: "'Orbitron', sans-serif",
    marginBottom: '25px',
    textShadow: '0 0 10px #545959ff',
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    borderRadius: '10px',
    border: '2px solid rgba(228, 239, 239, 1)',
    backgroundColor: 'transparent',
    color: '#fff',
    fontSize: '1rem',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: 'rgba(221, 232, 232, 1)',
    color: '#000',
    fontWeight: 'bold',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    boxShadow: '0 0 15px #6a7474ff',
    transition: '0.3s',
  },
};

export default Login;

