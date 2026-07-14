import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';

export const AboutWorkspace: React.FC = () => {
  const [clocks, setClocks] = useState({
    threadA: 4.82,
    threadB: 5.12,
    busWidth: 512,
    quantumEntropy: 0.892,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setClocks({
        threadA: +(4.82 + Math.sin(Date.now() * 0.005) * 0.15).toFixed(2),
        threadB: +(5.12 + Math.cos(Date.now() * 0.004) * 0.12).toFixed(2),
        busWidth: Math.random() > 0.85 ? 1024 : 512,
        quantumEntropy: +(0.892 + Math.sin(Date.now() * 0.001) * 0.015).toFixed(3),
      });
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-transparent relative overflow-hidden">
      
      {/* Visual background node axis */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-pink-400/10 blur-3xl pointer-events-none" />

      <Container>
        <div className="max-w-5xl mx-auto">
          
          {/* Header Module */}
          <div className="mb-12 border-b border-slate-200/40 pb-8">
            <span className="font-mono text-[9px] font-black uppercase tracking-widest text-indigo-600 block mb-2">
              CONSOLE_LOG // COGNITIVE PROFILE KERNEL
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-tight">
              Deep Neural Systems <span className="font-serif italic font-medium text-indigo-600">Architect</span>
            </h1>
            <p className="font-body text-base text-text-muted mt-3 font-semibold max-w-2xl">
              Operating system specification logs mapping the cognitive engine layers, microservice orchestrations, and transformer models configuration parameters.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left panel: Advanced Systems Copy (Columns: 7 of 12) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              {/* Box 1: Core Systems Theory */}
              <div className="glassmorphism p-8 rounded-[32px] border border-white/60 shadow-glass relative overflow-hidden">
                <h3 className="font-heading text-xl font-black text-slate-800 mb-4">
                  Autonomous System Directives
                </h3>
                <p className="font-body text-sm text-text-muted leading-relaxed font-semibold mb-4">
                  We engineer self-healing compiler loops that ingest log payloads and automatically deploy runtime patches on edge clusters. By abstracting routing structures to serverless CDNs, we achieve ultra-low latencies for transactional indices.
                </p>
                <p className="font-body text-sm text-text-muted leading-relaxed font-semibold">
                  This architecture acts as a bridge between human neural intents and computing interfaces, translating complex voice synthetics directly to machine-compiled bytecode.
                </p>
              </div>

              {/* Box 2: Memory Heap Allocations */}
              <div className="glassmorphism p-8 rounded-[32px] border border-white/60 shadow-glass relative overflow-hidden">
                <h3 className="font-heading text-lg font-black text-slate-800 mb-4">
                  High-Dimensional Vector Registries
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/40 border border-white/70 p-4 rounded-2xl shadow-sm">
                    <span className="font-mono text-[9px] text-slate-400 font-bold block mb-1">NODE_WEIGHT_A</span>
                    <span className="font-heading text-xl font-black text-indigo-600">1.892 M/s</span>
                  </div>
                  <div className="bg-white/40 border border-white/70 p-4 rounded-2xl shadow-sm">
                    <span className="font-mono text-[9px] text-slate-400 font-bold block mb-1">NODE_WEIGHT_B</span>
                    <span className="font-heading text-xl font-black text-pink-600">3.402 M/s</span>
                  </div>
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

            </div>

            {/* Right panel: Active Hardware Diagnostic Dials (Columns: 5 of 12) */}
            <div className="lg:col-span-5 flex">
              <div className="glassmorphism p-8 rounded-[32px] border border-white/70 shadow-glass flex flex-col justify-between w-full relative overflow-hidden">
                <div className="animate-glass-sweep" />

                <div>
                  <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200/40">
                    <span className="font-heading text-xs font-black uppercase tracking-wider text-slate-700">Hardware Telemetry</span>
                    <span className="font-mono text-[9px] text-indigo-500 font-bold">ONLINE</span>
                  </div>

                  <div className="flex flex-col gap-5">
                    {/* Diagnostic progress bars */}
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                        <span>CPU Thread A Clock</span>
                        <span className="font-mono">{clocks.threadA} GHz</span>
                      </div>
                      <div className="h-2 bg-slate-200/40 rounded-full overflow-hidden border border-white/60">
                        <motion.div 
                          className="h-full bg-indigo-500 rounded-full"
                          animate={{ width: `${(clocks.threadA / 6.0) * 100}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                        <span>CPU Thread B Clock</span>
                        <span className="font-mono">{clocks.threadB} GHz</span>
                      </div>
                      <div className="h-2 bg-slate-200/40 rounded-full overflow-hidden border border-white/60">
                        <motion.div 
                          className="h-full bg-pink-500 rounded-full"
                          animate={{ width: `${(clocks.threadB / 6.0) * 100}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                        <span>Quantum Entropy Factor</span>
                        <span className="font-mono">{clocks.quantumEntropy}</span>
                      </div>
                      <div className="h-2 bg-slate-200/40 rounded-full overflow-hidden border border-white/60">
                        <motion.div 
                          className="h-full bg-emerald-500 rounded-full"
                          animate={{ width: `${(clocks.quantumEntropy / 1.2) * 100}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/40">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                    <span>BUS WIDTH RESOLUTION</span>
                    <span className="font-mono text-slate-700 font-black">{clocks.busWidth} BIT</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </Container>
    </div>
  );
};
