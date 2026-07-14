import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Loading: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('BOOTING SYSTEM...');
  const [phase, setPhase] = useState<'loading' | 'waveform'>('loading');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulated load progress
    const duration = 2000; // 2 seconds for boot
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setStatus('AION NEURAL CORE ONLINE');
          
          // Switch to waveform phase
          setTimeout(() => {
            setPhase('waveform');
            setStatus('SYSTEM CONSOLE UNLOCKED');
            
            // Hold waveform for 1.8 seconds then slide up to reveal
            setTimeout(() => {
              setIsVisible(false);
            }, 1800);
          }, 400);

          return 100;
        }

        // Diagnostic logs compilation steps
        if (next < 20) {
          setStatus('AION_OS: INTRO_HANDSHAKE...');
        } else if (next < 40) {
          setStatus('AION_OS: COMPILING_COGNITIVE_PIPELINES...');
        } else if (next < 60) {
          setStatus('AION_OS: ASSEMBLING_NEURAL_CORES...');
        } else if (next < 80) {
          setStatus('AION_OS: RESOLVING_MEMORY_CELLS...');
        } else {
          setStatus('AION_OS: STABILIZING_AURA_LIGHTS...');
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100vh',
            transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } // Apple-style Wipe
          }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#FAFAF9', // Pearl white
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
          }}
        >
          {/* Diagnostic logs lines trailing in top left background */}
          <div className="absolute top-8 left-8 font-mono text-[8px] text-slate-400/40 hidden md:block select-none pointer-events-none leading-relaxed">
            <div>SYS_MODEL: AION CORE EXECUTIVE // PROTOCOL v2.4</div>
            <div>SHIELD: VERIFIED SECURE GATEWAY // ENCRYPTED</div>
            <div>GRID_SECTOR: NEURAL_STACK_C1 // STABLE</div>
            <div>INTEGRITY: 100% SECURE DIRECTIVE // OK</div>
          </div>

          {/* Main Layout Container */}
          <div className="flex flex-col items-center max-w-sm w-full px-8 z-10">
            
            {/* Minimal logo status */}
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
              <span className="font-heading text-xs font-black uppercase tracking-widest text-slate-800">
                AION Systems Lab
              </span>
            </div>

            <AnimatePresence mode="wait">
              {phase === 'loading' ? (
                <motion.div
                  key="loading-ui"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.35 } }}
                  className="flex flex-col items-center w-full"
                >
                  {/* Cinematic Large Percentage Counter */}
                  <h2 
                    className="font-heading text-6xl md:text-8xl font-black tracking-tighter text-slate-800 mb-6"
                    style={{ fontFeatureSettings: '"tnum"' }}
                  >
                    {Math.round(progress)}%
                  </h2>

                  {/* Progress Bar Container */}
                  <div className="w-full h-[3px] bg-slate-200 rounded-full overflow-hidden mb-4">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="waveform-ui"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center w-full mb-6"
                >
                  {/* Voice waveform simulation bar nodes */}
                  <div className="flex items-center justify-center gap-1.5 h-14 mb-4">
                    {[...Array(11)].map((_, i) => {
                      const multiplier = 1 - Math.abs(i - 5) / 6;
                      return (
                        <motion.div
                          key={i}
                          className="w-1.5 rounded-full"
                          style={{
                            background: 'linear-gradient(to top, #6366F1, #06B6D4)',
                          }}
                          animate={{
                            height: [12, Math.random() * 46 * multiplier + 12, 12],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.45 + i * 0.04,
                            ease: 'easeInOut',
                          }}
                        />
                      );
                    })}
                  </div>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.8] }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="font-heading text-[10px] font-black text-indigo-500 uppercase tracking-widest text-center"
                  >
                    Neural Sync Active
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Diagnostics Sequence Status Tag */}
            <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500 text-center font-bold h-4">
              {status}
            </p>
          </div>

          {/* Clean ambient glow overlay */}
          <div
            className="absolute inset-0 pointer-events-none -z-10"
            style={{
              background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.04) 0%, transparent 65%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loading;
