// // src/App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Login from './pages/Login';
// import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';
// import Landing from './pages/Landing'; 
// // ✅ Import kara bhool gaya tha
// import Home from './pages/Home';
// import Completion from './pages/Completion';
// import CustomCursor from "./components/CustomCursor";




// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Landing />} />         {/* 👈 Default page */}
//         <Route path="/login" element={<Login />} />       {/* 👈 Separate login path */}
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/completion" element={<Completion />} />

//       </Routes>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomCursor from "./components/CustomCursor";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Completion from "./pages/Completion";
import RippleCursor from "./components/RippleCursor";
import LogoAnimation from "./components/LogoAnimation";

function App() {
  return (
    <Router>
      {/* ✅ Cursor always visible */}
      <CustomCursor />
       <RippleCursor />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Routc:\Users\tarun\OneDrive\Desktop\sheribacke path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/completion" element={<Completion />} />
      </Routes>c:\Users\tarun\OneDrive\Desktop\sheriback
    </Router>
  );
}

export default App;

