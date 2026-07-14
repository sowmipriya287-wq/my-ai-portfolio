import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const AIRobot: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const robotCenterX = rect.left + rect.width / 2;
      const robotCenterY = rect.top + rect.height / 2;

      // Vector from center to mouse
      const dx = e.clientX - robotCenterX;
      const dy = e.clientY - robotCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // 3D Tilting calculation (Max 12 degrees)
      const maxTilt = 10;
      const tiltX = -(dy / window.innerHeight) * maxTilt;
      const tiltY = (dx / window.innerWidth) * maxTilt;

      setTilt({ x: tiltX, y: tiltY });

      // Eye offset (Limit to 5px displacement)
      const maxOffset = 6;
      if (distance === 0) {
        setEyeOffset({ x: 0, y: 0 });
      } else {
        const scale = Math.min(maxOffset, distance * 0.04) / distance;
        setEyeOffset({
          x: dx * scale,
          y: dy * scale,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '340px',
        height: '340px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 25px 50px rgba(79, 70, 229, 0.08))',
        perspective: '1000px',
      }}
      animate={{
        y: [0, -10, 0], // Breathing vertical float
        rotateY: tilt.y, // Mouse-driven 3D rotation Y
        rotateX: tilt.x, // Mouse-driven 3D rotation X
      }}
      transition={{
        y: {
          repeat: Infinity,
          duration: 5,
          ease: 'easeInOut',
        },
        rotateY: { type: 'spring', stiffness: 150, damping: 20 },
        rotateX: { type: 'spring', stiffness: 150, damping: 20 },
      }}
    >
      {/* SVG Premium Robot Head */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glow behind head */}
        <circle cx="100" cy="100" r="70" fill="url(#bg-glow)" opacity="0.35" />

        {/* Neck */}
        <rect x="88" y="142" width="24" height="28" rx="8" fill="#E2E8F0" />
        <rect x="92" y="146" width="16" height="12" rx="4" fill="#CBD5E1" />

        {/* Neck Base / Collar */}
        <path d="M60 170 C60 170, 80 185, 100 185 C120 185, 140 170, 140 170" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />

        {/* Head Shell Backing */}
        <circle cx="100" cy="95" r="54" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
        
        {/* Side Ear/Joint pods */}
        <circle cx="43" cy="98" r="8" fill="#CBD5E1" />
        <circle cx="43" cy="98" r="4" fill="#94A3B8" />
        <circle cx="157" cy="98" r="8" fill="#CBD5E1" />
        <circle cx="157" cy="98" r="4" fill="#94A3B8" />

        {/* Glass Face Mask */}
        <rect
          x="52"
          y="62"
          width="96"
          height="66"
          rx="33"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="3.5"
        />

        {/* Glass reflections */}
        <path
          d="M 62,80 A 30,30 0 0,1 138,80"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Left Eye Socket */}
        <circle cx="80" cy="95" r="14" fill="#1E293B" />
        {/* Left Glowing Pupil with mouse tracking + glow animation */}
        <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
          {/* Main Cyan Glow */}
          <motion.circle
            cx="80"
            cy="95"
            r="8"
            fill="#06B6D4"
            filter="url(#cyan-glow)"
            animate={{
              r: [7, 9.5, 7],
              fill: ['#06B6D4', '#22D3EE', '#06B6D4']
            }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
              ease: 'easeInOut'
            }}
          />
          <circle cx="80" cy="95" r="5" fill="#E0F7FA" />
          <circle cx="78" cy="93" r="1.5" fill="#FFFFFF" />
        </g>

        {/* Right Eye Socket */}
        <circle cx="120" cy="95" r="14" fill="#1E293B" />
        {/* Right Glowing Pupil with mouse tracking + glow animation */}
        <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
          {/* Main Cyan Glow */}
          <motion.circle
            cx="120"
            cy="95"
            r="8"
            fill="#06B6D4"
            filter="url(#cyan-glow)"
            animate={{
              r: [7, 9.5, 7],
              fill: ['#06B6D4', '#22D3EE', '#06B6D4']
            }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
              ease: 'easeInOut'
            }}
          />
          <circle cx="120" cy="95" r="5" fill="#E0F7FA" />
          <circle cx="118" cy="93" r="1.5" fill="#FFFFFF" />
        </g>

        {/* Soft Cheek highlight */}
        <path d="M 64,115 Q 100,122 136,115" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="2" fill="none" />

        {/* Definitions for gradients and filters */}
        <defs>
          <filter id="cyan-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          
          <radialGradient id="bg-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
};
