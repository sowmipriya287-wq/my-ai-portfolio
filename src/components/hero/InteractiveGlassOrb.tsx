import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const InteractiveGlassOrb: React.FC = () => {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt variables
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for tilt
  const springX = useSpring(mouseX, { damping: 25, stiffness: 120 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 120 });

  // Rotate coordinates (max 15deg)
  const rotateX = useTransform(springY, [-200, 200], [15, -15]);
  const rotateY = useTransform(springX, [-200, 200], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!orbRef.current) return;
      const rect = orbRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Displacements relative to center of the orb
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  // Framer Motion liquid morph transitions for the SVG paths
  const blobPaths = {
    state1: "M 100,100 C 140,80 180,100 170,140 C 160,180 120,170 100,170 C 70,170 30,150 40,110 C 50,70 60,120 100,100 Z",
    state2: "M 100,100 C 160,70 150,110 160,150 C 170,190 130,160 100,170 C 60,180 40,160 50,120 C 60,80 40,130 100,100 Z",
    state3: "M 100,100 C 130,90 170,70 180,120 C 190,170 140,180 100,170 C 60,160 30,130 30,90 C 30,50 70,110 100,100 Z",
  };

  return (
    <div className="relative w-[340px] h-[340px] flex items-center justify-center select-none" ref={orbRef}>
      
      {/* 1. Behind Soft Shadow/Glow (Slow breath) */}
      <motion.div
        animate={{
          scale: isHovered ? [1, 1.08, 1] : [1, 1.03, 1],
          opacity: isHovered ? 0.8 : 0.6,
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "easeInOut",
        }}
        className="absolute w-[220px] h-[220px] rounded-full filter blur-3xl pointer-events-none -z-10"
        style={{
          background: "radial-gradient(circle, rgba(129, 140, 248, 0.45) 0%, rgba(6, 182, 212, 0.25) 50%, rgba(255, 255, 255, 0) 70%)"
        }}
      />

      {/* 2. 3D Tilt Container */}
      <motion.div
        style={{
          width: '260px',
          height: '260px',
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex items-center justify-center cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        
        {/* Layer 2A: The Morphing Liquid SVG Glass core */}
        <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center" style={{ transform: 'translateZ(10px)' }}>
          <svg viewBox="0 0 200 200" className="w-[260px] h-[260px] filter drop-shadow(0 15px 35px rgba(148,163,184,0.15))">
            <defs>
              {/* Glass overlay gradient */}
              <linearGradient id="orbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.75)" />
                <stop offset="35%" stopColor="rgba(238, 242, 255, 0.45)" />
                <stop offset="70%" stopColor="rgba(224, 242, 254, 0.35)" />
                <stop offset="100%" stopColor="rgba(255, 241, 242, 0.55)" />
              </linearGradient>
              
              {/* Internal glow overlay */}
              <radialGradient id="innerGlow" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.8)" />
                <stop offset="50%" stopColor="rgba(236, 254, 255, 0.2)" />
                <stop offset="100%" stopColor="rgba(129, 140, 248, 0.15)" />
              </radialGradient>

              {/* Glass Reflection Ring */}
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.8)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.05)" stopOpacity="0" />
                <stop offset="100%" stopColor="rgba(129, 140, 248, 0.3)" />
              </linearGradient>
            </defs>

            {/* Morphing Base Liquid Shape */}
            <motion.path
              fill="url(#orbGradient)"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.5"
              animate={{
                d: [blobPaths.state1, blobPaths.state2, blobPaths.state3, blobPaths.state1]
              }}
              transition={{
                duration: isHovered ? 8 : 14,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Glowing Inner Core */}
            <motion.path
              fill="url(#innerGlow)"
              animate={{
                d: [blobPaths.state3, blobPaths.state1, blobPaths.state2, blobPaths.state3]
              }}
              transition={{
                duration: isHovered ? 10 : 16,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              opacity="0.85"
            />

            {/* Realistic Light glare highlight curves */}
            <path
              d="M 60,65 C 80,48 120,48 140,65"
              stroke="rgba(255, 255, 255, 0.65)"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 70,72 C 85,60 115,60 130,72"
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="150" cy="80" r="4" fill="rgba(255, 255, 255, 0.5)" />
            <circle cx="142" cy="74" r="2" fill="rgba(255, 255, 255, 0.4)" />
          </svg>
        </div>

        {/* Layer 2B: Decorative Glass Ring orbiting the Core in 3D */}
        <motion.div
          style={{
            position: 'absolute',
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            border: '2px solid rgba(255, 255, 255, 0.65)',
            transform: 'translateZ(-15px) rotateX(75deg) rotateY(15deg)',
            pointerEvents: 'none',
          }}
          animate={{
            rotateZ: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: isHovered ? 12 : 24,
            ease: "linear",
          }}
        />

        {/* Small floating glass orb satellites */}
        <motion.div
          className="absolute w-6 h-6 rounded-full glassmorphism flex items-center justify-center text-[8px] font-bold text-slate-400 border border-white/60 shadow-soft"
          style={{
            top: '15%',
            left: '5%',
            transform: 'translateZ(30px)',
          }}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />

        <motion.div
          className="absolute w-8 h-8 rounded-full glassmorphism border border-white/60 shadow-soft"
          style={{
            bottom: '12%',
            right: '2%',
            transform: 'translateZ(25px)',
          }}
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5,
            ease: "easeInOut",
          }}
        />

      </motion.div>
    </div>
  );
};

export default InteractiveGlassOrb;
