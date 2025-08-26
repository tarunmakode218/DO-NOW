import React, { useEffect } from "react";

const RippleCursor = () => {
  useEffect(() => {
    const createRipple = (e) => {
      const ripple = document.createElement("div");
      ripple.className = "ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);

      setTimeout(() => ripple.remove(), 8000);
    };

    window.addEventListener("mousemove", createRipple);

    return () => window.removeEventListener("mousemove", createRipple);
  }, []);

  return null;
};

export default RippleCursor;
