import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const Cursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Motion values for coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for outer ring momentum lag
  const springConfig = { damping: 30, stiffness: 250, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if mouse is hovering over an interactive node
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.closest('.cursor-pointer') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA';

      setIsHovered(!!isInteractive);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Inner Core Dot (tracks mouse coordinates instantly) */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: '#4F46E5', // Indigo Core
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 999999,
          translateX: mouseX,
          translateY: mouseY,
          x: '-50%',
          y: '-50%',
        }}
      />

      {/* 2. Outer Smooth Spring Ring (lags slightly for high-end feel) */}
      <motion.div
        animate={{
          scale: isHovered ? 2.5 : 1,
          borderColor: isHovered ? '#06B6D4' : '#4F46E5', // Cyans on hover
          backgroundColor: isHovered ? 'rgba(6, 182, 212, 0.05)' : 'rgba(79, 70, 229, 0)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '26px',
          height: '26px',
          border: '1.5px solid #4F46E5',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 999998,
          translateX: springX,
          translateY: springY,
          x: '-50%',
          y: '-50%',
        }}
      />
    </>
  );
};
export default Cursor;
