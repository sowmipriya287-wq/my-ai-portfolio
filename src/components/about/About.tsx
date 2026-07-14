import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '../ui/Container';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Monitor scroll for parallax depth shifting
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const helixRotate = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 4]);

  const [telemetry, setTelemetry] = useState({
    synapseRate: 98.4,
    cacheHit: 99.2,
    coreTemp: 34.5,
    secProtocol: 'SECURE // SSL_V3'
  });

  const [idleAngle, setIdleAngle] = useState(0);

  useEffect(() => {
    let animId: number;
    const tick = () => {
      setIdleAngle(prev => (prev + 0.015) % (Math.PI * 2));
      setTelemetry(prev => ({
        ...prev,
        synapseRate: +(98.4 + Math.sin(Date.now() * 0.001) * 1.2).toFixed(1),
        coreTemp: +(34.5 + Math.cos(Date.now() * 0.002) * 0.8).toFixed(1)
      }));
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  // DNA base pairs mapping coordinates
  const nodesCount = 11;
  const nodes = [];
  const activeRotateAngle = helixRotate.get() + idleAngle;

  for (let i = 0; i < nodesCount; i++) {
    const yPos = 30 + (i * 24);
    const phase = (i / nodesCount) * Math.PI * 2.8 + activeRotateAngle;
    const amp = 50;
    const xLeft = 100 + Math.sin(phase) * amp;
    const xRight = 100 - Math.sin(phase) * amp;
    const zLeft = Math.cos(phase);
    const zRight = -Math.cos(phase);

    nodes.push({
      y: yPos,
      left: { x: xLeft, z: zLeft },
      right: { x: xRight, z: zRight }
    });
  }

  return (
    <section id="about" ref={containerRef} className="py-24 bg-transparent relative overflow-hidden">
      
      {/* Background active telemetry grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.015)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(99,102,241,0.015)_1.5px,transparent_1.5px)] [background-size:40px_40px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
          
          {/* Left Column: Awwwards-style Editorial Typography (Columns: 7 of 12) */}
          <motion.div
            style={{ y: yLeft }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="glassmorphism p-10 rounded-[32px] border border-white/60 shadow-glass flex flex-col justify-between h-full relative group">
              <div className="animate-glass-sweep" />

              <div>
                {/* Tech code line */}
                <div className="flex justify-between items-center mb-8 border-b border-slate-200/40 pb-4">
                  <span className="font-heading text-[10px] font-black uppercase tracking-widest text-indigo-600">
                    MODULE 01 // COGNITIVE ARCHITECTURE
                  </span>
                  <span className="font-mono text-[9px] text-slate-400 font-bold">
                    SYSTEM_CORE: OK
                  </span>
                </div>

                {/* Highly advanced Editorial vision quote */}
                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-800 leading-[1.12] mb-8">
                  We <span className="font-serif italic font-medium text-indigo-500 bg-gradient-to-r from-indigo-500 via-cyan-500 to-pink-500 bg-clip-text text-transparent">orchestrate</span> asynchronous microservice loops to index high-dimensional <span className="font-serif italic font-medium text-pink-500">semantic vectors</span> at the edge.
                </h2>
              </div>

              {/* Unique technical metrics tags */}
              <div className="border-t border-slate-200/40 pt-8 mt-6">
                <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed font-bold max-w-xl mb-6">
                  Accelerating distributed language models through custom-mapped logic gates, database normalization cascades, and serverless EC2 clusters.
                </p>

                {/* Telemetry quick status chips */}
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-3.5 py-1.5 rounded-xl border border-white/70 bg-white/40 font-mono text-[10px] font-black text-slate-600 shadow-sm">
                    UPLINK: TLS_1.3
                  </span>
                  <span className="px-3.5 py-1.5 rounded-xl border border-white/70 bg-white/40 font-mono text-[10px] font-black text-slate-600 shadow-sm">
                    GATE: ACCELERATED
                  </span>
                  <span className="px-3.5 py-1.5 rounded-xl border border-white/70 bg-white/40 font-mono text-[10px] font-black text-slate-600 shadow-sm">
                    LATENCY: 0.08MS
                  </span>
                </div>

                {/* Download Spec Sheet Link */}
                <div className="mt-6 pt-4 border-t border-slate-200/20 flex">
                  <a
                    href="/resume/Sowmiya_Resume.pdf"
                    download="Sowmiya_Resume.pdf"
                    className="inline-flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-500 transition-colors duration-300 cursor-pointer"
                  >
                    <span>Download Spec Sheet (Resume)</span>
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0">
                      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-indigo-400/20 rounded-tr-[32px]" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-indigo-400/20 rounded-bl-[32px]" />
            </div>
          </motion.div>

          {/* Right Column: Split Screen Telemetry Display Board (Columns: 5 of 12) */}
          <motion.div
            style={{ y: yRight }}
            className="lg:col-span-5 flex"
          >
            <div className="glassmorphism-darker w-full p-8 rounded-[32px] border border-white/70 shadow-glass relative flex flex-col md:flex-row lg:flex-col gap-6 justify-between overflow-hidden group">
              <div className="animate-glass-sweep" />

              {/* Dynamic Radar Sweeper visualizer panel */}
              <div className="w-full flex items-center justify-between border-b border-slate-200/40 pb-6 relative z-10">
                <div className="flex flex-col gap-1">
                  <span className="font-heading text-[10px] font-black uppercase tracking-widest text-slate-800">
                    Radar Monitor
                  </span>
                  <span className="font-mono text-[8px] text-slate-400 font-bold uppercase">
                    SECTOR_C3 // SCANNING
                  </span>
                </div>
                
                {/* Visual radar circular sweep node */}
                <div className="w-14 h-14 rounded-full border border-indigo-400/25 relative flex items-center justify-center overflow-hidden bg-white/30">
                  <div className="absolute inset-1 rounded-full border border-dashed border-indigo-400/15" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-transparent origin-center"
                  />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                </div>
              </div>

              {/* Left Subsection: DNA Helix Stream */}
              <div className="w-full flex flex-col md:flex-row items-center gap-6 relative z-10 flex-grow py-4">
                
                {/* DNA Helix vector layout */}
                <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
                  <svg viewBox="0 0 200 300" className="w-[120px] h-[200px] filter drop-shadow(0 4px 10px rgba(99,102,241,0.06))">
                    <defs>
                      <linearGradient id="dnaGradLine" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                    </defs>

                    {/* Rungs */}
                    {nodes.map((node, idx) => (
                      <line
                        key={`line-${idx}`}
                        x1={node.left.x}
                        y1={node.y}
                        x2={node.right.x}
                        y2={node.y}
                        stroke="url(#dnaGradLine)"
                        strokeWidth={0.8}
                        opacity={Math.max(0.18, (node.left.z + node.right.z + 2) / 4)}
                      />
                    ))}

                    {/* Left node circles */}
                    {nodes.map((node, idx) => {
                      const scale = 0.8 + (node.left.z + 1) * 0.2;
                      const opacity = 0.4 + (node.left.z + 1) * 0.3;
                      return (
                        <circle
                          key={`l-${idx}`}
                          cx={node.left.x}
                          cy={node.y}
                          r={3 * scale}
                          fill={node.left.z > 0 ? '#6366F1' : '#06B6D4'}
                          opacity={opacity}
                        />
                      );
                    })}

                    {/* Right node circles */}
                    {nodes.map((node, idx) => {
                      const scale = 0.8 + (node.right.z + 1) * 0.2;
                      const opacity = 0.4 + (node.right.z + 1) * 0.3;
                      return (
                        <circle
                          key={`r-${idx}`}
                          cx={node.right.x}
                          cy={node.y}
                          r={3 * scale}
                          fill={node.right.z > 0 ? '#EC4899' : '#F472B6'}
                          opacity={opacity}
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Telemetry detailed parameter list */}
                <div className="w-full md:w-1/2 flex flex-col gap-3">
                  <span className="font-heading text-[9px] font-black text-slate-700 uppercase tracking-widest block mb-1">
                    Internal Metrics
                  </span>
                  
                  <div className="bg-white/40 border border-white/60 p-2.5 rounded-xl flex justify-between items-center shadow-sm">
                    <span className="font-mono text-[8px] font-black text-slate-500 uppercase">SYNAPSE RATE:</span>
                    <span className="font-mono text-[10px] font-black text-indigo-600">{telemetry.synapseRate} G/s</span>
                  </div>

                  <div className="bg-white/40 border border-white/60 p-2.5 rounded-xl flex justify-between items-center shadow-sm">
                    <span className="font-mono text-[8px] font-black text-slate-500 uppercase">CORE TEMP:</span>
                    <span className="font-mono text-[10px] font-black text-pink-600">{telemetry.coreTemp} °C</span>
                  </div>

                  <div className="bg-white/40 border border-white/60 p-2.5 rounded-xl flex justify-between items-center shadow-sm">
                    <span className="font-mono text-[8px] font-black text-slate-500 uppercase">CACHE HIT:</span>
                    <span className="font-mono text-[10px] font-black text-cyan-600">{telemetry.cacheHit}%</span>
                  </div>
                </div>

              </div>

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-indigo-400/20 rounded-tl-[32px]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-indigo-400/20 rounded-br-[32px]" />
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default About;
