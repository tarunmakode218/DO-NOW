// // src/pages/Dashboard.jsx
// import React, { useState, useEffect } from 'react';
// import AnalogClock from '../components/AnalogClock';

// const Dashboard = () => {
//   const [showTaskForm, setShowTaskForm] = useState(false);
//   const [task, setTask] = useState('');
//   const [deadline, setDeadline] = useState('');
//   const [time, setTime] = useState(new Date().toLocaleTimeString());

//   // ⏰ Live Clock Effect
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTime(new Date().toLocaleTimeString());
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!task || !deadline) {
//       alert("Please fill all fields");
//       return;
//     }

//     alert(`📝 Task: ${task}\n📅 Deadline: ${deadline}`);
//     setTask('');
//     setDeadline('');
//     setShowTaskForm(false); // 🧨 Hide form after submission
//   };

//   return (
//     <div style={styles.wrapper}>
//          <AnalogClock />
//       {/* Navbar */}
//       <div style={styles.navbar}>
//         <h1 style={styles.logo}>🧠 FocusBoard</h1>
//         <div style={styles.clock}>{time}</div>
//       </div>

//       {/* Main Content */}
//       <div style={styles.main}>
//         {!showTaskForm && (
//           <button style={styles.openBtn} onClick={() => setShowTaskForm(true)}>
//             ➕ Add Task
//           </button>
//         )}

//         {showTaskForm && (
//           <div style={styles.card}>
//             <h2 style={styles.heading}>🚀 Add a New Task</h2>
//             <form onSubmit={handleSubmit}>
//               <input
//                 type="text"
//                 placeholder="Enter task..."
//                 value={task}
//                 onChange={(e) => setTask(e.target.value)}
//                 style={styles.input}
//               />
//               <input
//                 type="datetime-local"
//                 value={deadline}
//                 onChange={(e) => setDeadline(e.target.value)}
//                 style={styles.input}
//               />
//               <button type="submit" style={styles.button}>Submit Task</button>
//               <button
//                 type="button"
//                 style={styles.cancelBtn}
//                 onClick={() => setShowTaskForm(false)}
//               >
//                 Cancel
//               </button>
//             </form>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// const styles = {
//   wrapper: {
//     height: '100vh',
//     background: 'linear-gradient(to right, #0f2027, #203a43, #2c5364)',
//     color: 'white',
//     fontFamily: 'Segoe UI, sans-serif',
//     display: 'flex',
//     flexDirection: 'column',
//   },
//   navbar: {
//     padding: '20px 40px',
//     backgroundColor: '#111',
//     borderBottom: '1px solid #333',
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   logo: {
//     fontSize: '1.6rem',
//     fontWeight: 'bold',
//   },
//   clock: {
//     fontSize: '1.2rem',
//     fontFamily: 'monospace',
//     backgroundColor: '#222',
//     padding: '8px 12px',
//     borderRadius: '8px',
//   },
//   main: {
//     flex: 1,
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: '40px',
//   },
//   openBtn: {
//     backgroundColor: '#00bcd4',
//     padding: '15px 25px',
//     fontSize: '1.1rem',
//     border: 'none',
//     borderRadius: '10px',
//     cursor: 'pointer',
//     fontWeight: 'bold',
//   },
//   card: {
//     backgroundColor: '#1f1f1f',
//     padding: '30px',
//     borderRadius: '12px',
//     boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
//     width: '100%',
//     maxWidth: '500px',
//   },
//   heading: {
//     marginBottom: '20px',
//     textAlign: 'center',
//     fontSize: '24px',
//   },
//   input: {
//     width: '100%',
//     padding: '12px',
//     marginBottom: '15px',
//     borderRadius: '8px',
//     border: 'none',
//     fontSize: '1rem',
//     outline: 'none',
//     backgroundColor: '#333',
//     color: 'white',
//   },
//   button: {
//     width: '100%',
//     padding: '12px',
//     backgroundColor: '#28a745',
//     border: 'none',
//     color: 'white',
//     fontWeight: 'bold',
//     borderRadius: '8px',
//     fontSize: '1rem',
//     cursor: 'pointer',
//     marginBottom: '10px',
//   },
//   cancelBtn: {
//     width: '100%',
//     padding: '12px',
//     backgroundColor: '#dc3545',
//     border: 'none',
//     color: 'white',
//     fontWeight: 'bold',
//     borderRadius: '8px',
//     fontSize: '1rem',
//     cursor: 'pointer',
//   },
// };

// export default Dashboard;
// src/pages/Dashboard.jsx
import React from 'react';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const dummyTasks = [
    { task: "Learn React", deadline: "2025-07-25 18:00", status: "Pending" },
    { task: "Project UI Final", deadline: "2025-07-22 23:00", status: "Completed" },
  ];

  return (
    <div style={styles.wrapper}>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.title}>📋 Dashboard</h1>
        {dummyTasks.map((item, i) => (
          <div key={i} style={{ ...styles.card, borderLeft: `5px solid ${item.status === 'Completed' ? '#28a745' : '#ffc107'}` }}>
            <h3>{item.task}</h3>
            <p>⏰ Deadline: {item.deadline}</p>
            <p>Status: <b>{item.status}</b></p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    backgroundColor: '#000',
    color: '#fff',
    minHeight: '100vh',
    fontFamily: "'Orbitron', sans-serif",
  },
  container: {
    padding: '40px',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '30px',
    color: '#00f7ff',
  },
  card: {
    backgroundColor: '#111',
    padding: '20px',
    marginBottom: '20px',
    borderRadius: '10px',
    boxShadow: '0 0 10px #00f7ff',
  },
};

export default Dashboard;

