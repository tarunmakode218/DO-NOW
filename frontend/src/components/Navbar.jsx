
// import React, { useState, useEffect } from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import bgImage from '../assets/bgimage3.png';
// import profileImg from '../assets/default-avatar.png';

// const Navbar = () => {
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [user, setUser] = useState({});
//   const navigate = useNavigate();

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem('user'));
//     if (data) setUser(data);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     alert("🚪 Logged out");
//     navigate("/login");
//   };

//   return (
//     <div style={{ ...styles.navWrapper, backgroundImage: `url(${bgImage})` }}>
//       <nav style={styles.navBar}>
//         <div style={styles.links}>
         
//                  <NavLink
//           to="/home"
//           style={({ isActive }) => isActive ? styles.activeLink : styles.navItem}
//           className="hover-effect"
//         >
//           Home
//         </NavLink>
//         <NavLink
//           to="/dashboard"
//           style={({ isActive }) => isActive ? styles.activeLink : styles.navItem}
//           className="hover-effect"
//         >
//           Dashboard
//         </NavLink>
//         <NavLink
//           to="/completion"
//           style={({ isActive }) => isActive ? styles.activeLink : styles.navItem}
//           className="hover-effect"
//         >
//           Completion
//         </NavLink>
//         </div>

//         <div style={styles.profileWrapper}>
//           <img
//             src={profileImg}
//             alt="avatar"
//             style={styles.avatar}
//             onClick={() => setDropdownOpen(!dropdownOpen)}
//           />

//           {dropdownOpen && (
//             <div style={styles.dropdown}>
//               <div style={styles.userDetail}><b>{user.name}</b></div>
//               <div style={styles.userDetail}>📧 {user.email}</div>
//               <div style={styles.userDetail}>🎂 Age: {user.age}</div>
//               <div style={styles.userDetail}>🌍 {user.country}</div>
//               <div style={styles.logoutBtn} onClick={handleLogout}>Logout</div>
//             </div>
//           )}
//         </div>
//       </nav>
//     </div>
//   );
// };
// const styles = {
//   navWrapper: {
//     width: '95%',
//     backgroundSize: 'cover',
//     padding: '15px 40px',
//     backgroundPosition: 'center',
//   },
//   navBar: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     position: 'relative', // ✅ this is important for dropdown positioning
//   },
//   links: {
//     display: 'flex',
//     gap: '25px',
//   },
//   navItem: {
//     color: '#fff',
//     textDecoration: 'none',
//     fontSize: '1.1rem',
//     fontWeight: 'bold',
//   },
//   activeLink: {
//     color: '#ff3c3c',
//     borderBottom: '2px solid red',
//   },
//   profileWrapper: {
//     position: 'relative', // ✅ avatar ke basis pe dropdown dikhega
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   avatar: {
//     width: '45px',
//     height: '45px',
//     borderRadius: '50%',
//     cursor: 'pointer',
//     border: '2px solid #fff',
//   },
//   dropdown: {
//     position: 'absolute',
//     top: '55px', // thoda aur tight
//     right: 0,
//     background: '#111',
//     borderRadius: '10px',
//     padding: '10px 15px',
//     boxShadow: '0 0 15px rgba(0,0,0,0.5)',
//     color: '#fff',
//     zIndex: 1000,
//     minWidth: '200px',
//   },
//   userDetail: {
//     padding: '5px 0',
//     borderBottom: '1px solid #333',
//     fontSize: '0.9rem',
//   },
//   logoutBtn: {
//     padding: '10px 0',
//     color: '#ff4d4d',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//     textAlign: 'center',
//   }
// };




// export default Navbar;
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import bgImage from '../assets/bgimage3.png';
import profileImg from '../assets/default-avatar.png';
import '../index.css'; // ✅ Make sure you create this file

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('user'));
    if (data) setUser(data);

    // ✅ Pointer glow effect listener
    const syncPointer = ({ x, y }) => {
      const xp = (x / window.innerWidth).toFixed(2);
      const yp = (y / window.innerHeight).toFixed(2);
      document.documentElement.style.setProperty('--x', x.toFixed(2));
      document.documentElement.style.setProperty('--y', y.toFixed(2));
      document.documentElement.style.setProperty('--xp', xp);
      document.documentElement.style.setProperty('--yp', yp);
    };
    window.addEventListener('pointermove', syncPointer);
    return () => window.removeEventListener('pointermove', syncPointer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    alert("🚪 Logged out");
    navigate("/login");
  };

  return (
    <div style={{ ...styles.navWrapper, backgroundImage: `url(${bgImage})` }}>
      <nav style={styles.navBar}>
        <div style={styles.links}>
          <NavLink
            to="/home"
            style={({ isActive }) => isActive ? styles.activeLink : styles.navItem}
            className="hover-effect"
          >
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            style={({ isActive }) => isActive ? styles.activeLink : styles.navItem}
            className="hover-effect"
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/completion"
            style={({ isActive }) => isActive ? styles.activeLink : styles.navItem}
            className="hover-effect"
          >
            Completion
          </NavLink>
        </div>

        <div style={styles.profileWrapper}>
          <img
            src={profileImg}
            alt="avatar"
            style={styles.avatar}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />

          {dropdownOpen && (
            <div style={styles.dropdown}>
              <div style={styles.userDetail}><b>{user.name}</b></div>
              <div style={styles.userDetail}>📧 {user.email}</div>
              <div style={styles.userDetail}>🎂 Age: {user.age}</div>
              <div style={styles.userDetail}>🌍 {user.country}</div>
              <div style={styles.logoutBtn} onClick={handleLogout}>Logout</div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

const styles = {
  navWrapper: {
    width: '95%',
    backgroundSize: 'cover',
    padding: '15px 40px',
    backgroundPosition: 'center',
  },
  navBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  links: {
    display: 'flex',
    gap: '25px',
  },
  navItem: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
  activeLink: {
    color: '#ff3c3c',
    borderBottom: '2px solid red',
  },
  profileWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    cursor: 'pointer',
    border: '2px solid #fff',
  },
  dropdown: {
    position: 'absolute',
    top: '55px',
    right: 0,
    background: '#111',
    borderRadius: '10px',
    padding: '10px 15px',
    boxShadow: '0 0 15px rgba(0,0,0,0.5)',
    color: '#fff',
    zIndex: 1000,
    minWidth: '200px',
  },
  userDetail: {
    padding: '5px 0',
    borderBottom: '1px solid #333',
    fontSize: '0.9rem',
  },
  logoutBtn: {
    padding: '10px 0',
    color: '#ff4d4d',
    fontWeight: 'bold',
    cursor: 'pointer',
    textAlign: 'center',
  }
};

export default Navbar;


