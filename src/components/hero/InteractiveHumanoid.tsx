import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export const InteractiveHumanoid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [handOffset, setHandOffset] = useState({ x: 0, y: 0 });

  // Spring animations for smooth mouse responsiveness
  const springX = useSpring(0, { stiffness: 100, damping: 20 });
  const springY = useSpring(0, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Eye offset limits (max 5px displacement)
      const maxEyeDisplacement = 5;
      if (dist === 0) {
        setEyeOffset({ x: 0, y: 0 });
      } else {
        const factor = Math.min(maxEyeDisplacement, dist * 0.03) / dist;
        setEyeOffset({
          x: dx * factor,
          y: dy * factor
        });
      }

      // Hand gesture pointer tracking limits
      const maxHandOffset = 18;
      if (dist !== 0) {
        const handFactor = Math.min(maxHandOffset, dist * 0.05) / dist;
        springX.set(dx * handFactor);
        springY.set(dy * handFactor);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  // Keep track of hand coordinate spring updates
  useEffect(() => {
    const unsubscribeX = springX.on('change', (val) => setHandOffset(prev => ({ ...prev, x: val })));
    const unsubscribeY = springY.on('change', (val) => setHandOffset(prev => ({ ...prev, y: val })));
    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [springX, springY]);

  return (
    <div 
      className="relative w-[340px] h-[360px] flex items-center justify-center select-none"
      ref={containerRef}
    >
      
      {/* 1. Behind Soft Hologram Pedestal light rays */}
      <div className="absolute bottom-6 w-[200px] h-[100px] pointer-events-none -z-10">
        <svg viewBox="0 0 100 50" className="w-full h-full opacity-40">
          <defs>
            <linearGradient id="holoRays" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(99, 102, 241, 0.4)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
          </defs>
          <polygon points="15,50 85,50 50,0" fill="url(#holoRays)" />
          {/* Hologram rings */}
          <ellipse cx="50" cy="46" rx="20" ry="3" stroke="rgba(99,102,241,0.5)" strokeWidth="0.5" fill="none" />
          <ellipse cx="50" cy="40" rx="14" ry="2" stroke="rgba(6,182,212,0.4)" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      {/* 2. Main Humanoid Body Container (Breathing vertical float) */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
          ease: 'easeInOut',
        }}
        className="w-full h-full flex items-center justify-center"
      >
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 200 220" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Core Reactor glow filter */}
            <filter id="coreGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Glass panel shading */}
            <linearGradient id="metallicBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#FAFAF9" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>

            <linearGradient id="visorOverlay" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* BACKGROUND LIGHTING CONE */}
          <circle cx="100" cy="100" r="75" fill="rgba(129, 140, 248, 0.08)" />

          {/* HEAD ASSEMBLY */}
          <g id="Head">
            {/* Head Neck */}
            <rect x="91" y="80" width="18" height="15" rx="4" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
            <line x1="91" y1="87" x2="109" y2="87" stroke="#94A3B8" strokeWidth="1" />

            {/* Ear Pods */}
            <circle cx="48" cy="50" r="6" fill="#94A3B8" />
            <circle cx="152" cy="50" r="6" fill="#94A3B8" />

            {/* Main Helmet Dome */}
            <rect x="52" y="16" width="96" height="70" rx="35" fill="url(#metallicBody)" stroke="#CBD5E1" strokeWidth="1.8" />
            
            {/* Visor Mask */}
            <rect x="62" y="32" width="76" height="36" rx="18" fill="url(#visorOverlay)" />
            
            {/* Left Eye */}
            <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
              <circle cx="83" cy="50" r="6" fill="#06B6D4" opacity="0.3" filter="url(#coreGlow)" />
              <circle cx="83" cy="50" r="3.5" fill="#06B6D4" />
              <circle cx="82" cy="49" r="1" fill="#FFFFFF" />
            </g>

            {/* Right Eye */}
            <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
              <circle cx="117" cy="50" r="6" fill="#06B6D4" opacity="0.3" filter="url(#coreGlow)" />
              <circle cx="117" cy="50" r="3.5" fill="#06B6D4" />
              <circle cx="116" cy="49" r="1" fill="#FFFFFF" />
            </g>

            {/* Visor Glare Sweep Line */}
            <path d="M 66 38 Q 100 48 134 38" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" fill="none" />
          </g>

          {/* TORSO ASSEMBLY */}
          <g id="Torso">
            {/* Shoulders plate */}
            <path d="M 50,110 L 150,110 L 138,125 L 62,125 Z" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
            
            {/* Main Chest Plate */}
            <path d="M 62,125 C 62,125 60,185 100,185 C 140,185 138,125 138,125 Z" fill="url(#metallicBody)" stroke="#CBD5E1" strokeWidth="1.8" />

            {/* Glowing Chest Core Reactor */}
            <g transform="translate(100, 152)">
              <motion.circle 
                r="13" 
                fill="#6366F1" 
                opacity="0.25" 
                filter="url(#coreGlow)"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              />
              <motion.circle 
                r="7.5" 
                fill="#6366F1" 
                animate={{ fill: ['#6366F1', '#a5b4fc', '#6366F1'] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
              />
              <circle r="4" fill="#EEF2FF" />
            </g>

            {/* Chest Grid Lines */}
            <path d="M 80,132 L 120,132" stroke="#E2E8F0" strokeWidth="1" />
            <path d="M 85,138 L 115,138" stroke="#E2E8F0" strokeWidth="1" />
          </g>

          {/* DRAGGING ACTIVE HAND ASSEMBLY */}
          <g id="HandArm" transform={`translate(${handOffset.x}, ${handOffset.y})`}>
            {/* Arm Joint connection */}
            <circle cx="160" cy="116" r="5" fill="#94A3B8" />

            {/* Arm Shaft */}
            <line x1="160" y1="116" x2="175" y2="150" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="160" y1="116" x2="175" y2="150" stroke="#94A3B8" strokeWidth="1" strokeLinecap="round" />

            {/* Hand assembly */}
            <circle cx="175" cy="150" r="4.5" fill="#CBD5E1" />
            
            {/* Fingers waving */}
            <path d="M 175,150 Q 185,140 185,134" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M 175,150 Q 190,146 190,139" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M 175,150 Q 188,154 191,148" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>

          {/* Left Arm Assembly (Passive floating on side) */}
          <g id="LeftArm">
            <circle cx="40" cy="116" r="5" fill="#94A3B8" />
            <line x1="40" y1="116" x2="28" y2="148" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="40" y1="116" x2="28" y2="148" stroke="#94A3B8" strokeWidth="1" strokeLinecap="round" />
            <circle cx="28" cy="148" r="4.5" fill="#CBD5E1" />
            <path d="M 28,148 Q 20,154 18,160" stroke="#94A3B8" strokeWidth="1.2" fill="none" />
          </g>

        </svg>
      </motion.div>

    </div>
  );
};

export default InteractiveHumanoid;
