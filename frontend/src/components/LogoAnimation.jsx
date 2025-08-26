import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png'; // your final black logo

const LogoAnimation = () => {
  const [showFinalLogo, setShowFinalLogo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFinalLogo(true);
    }, 2000); // animation duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-white overflow-hidden">
      <AnimatePresence>
        {!showFinalLogo && (
          <>
            <motion.div
              initial={{ x: '-100vw' }}
              animate={{ x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="w-16 h-16 border-4 border-black rounded-full"
            />
            <motion.div
              initial={{ x: '100vw' }}
              animate={{ x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[30px] border-transparent border-b-black ml-4"
            />
          </>
        )}
      </AnimatePresence>

      {showFinalLogo && (
        <motion.img
          src={logo}
          alt="Final Logo"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-28 h-28"
        />
      )}
    </div>
  );
};

export default LogoAnimation;
