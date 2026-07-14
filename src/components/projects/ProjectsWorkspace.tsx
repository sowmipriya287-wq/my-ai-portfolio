import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../ui/Container';

interface ProjectRegistryItem {
  id: string;
  name: string;
  payloadSize: string;
  linesOfCode: number;
  engineType: string;
  description: string;
  telemetryLogs: string[];
  status: string;
  color: string;
}

export const ProjectsWorkspace: React.FC = () => {
  const projects: ProjectRegistryItem[] = [
    {
      id: '01',
      name: 'AION Core Compiler Runtimes',
      payloadSize: '2.48 MB',
      linesOfCode: 12040,
      engineType: 'C++ / WebAssembly',
      description: 'Low-latency compiler loop modules designed to translate high-dimensional neural weights directly into optimized web client buffers.',
      telemetryLogs: [
        'INIT: BUFFER_A // ADDR: 0x48FA12',
        'COMPILING: MATRIX_PROJ // COGNITION: TRUE',
        'STATUS: STABLE // CACHE_HIT: 99.8%'
      ],
      status: 'VERIFIED',
      color: '#6366F1'
    },
    {
      id: '02',
      name: 'Asynchronous Vector Routing Nodes',
      payloadSize: '1.14 MB',
      linesOfCode: 4230,
      engineType: 'Rust / Edge Functions',
      description: 'Distributed router network layers managing semantic similarity caches and Pinecone database normalizations at edge gateways.',
      telemetryLogs: [
        'CONNECT: EDGE_NODE_C9 // RADAR: OK',
        'ROUTING: PINECONE_STREAM // CACHE: ACTIVE',
        'LATENCY: 0.04ms // PAYLOAD: SECURE'
      ],
      status: 'ONLINE',
      color: '#06B6D4'
    },
    {
      id: '03',
      name: 'Holographic Interactive Canvas Systems',
      payloadSize: '4.82 MB',
      linesOfCode: 24900,
      engineType: 'TypeScript / Canvas',
      description: 'High-fidelity HTML5 drawing matrices mapping real-time spring constraints and mouse tracking pupil algorithms.',
      telemetryLogs: [
        'REFRESH: 120FPS // CONST_SPRING: 85',
        'GRAVITY_FIELD: ACTIVE // NODES: 12',
        'DELEGATE: MAIN_RENDER_THREAD'
      ],
      status: 'DELEGATED',
      color: '#EC4899'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-transparent relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-pink-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />

      <Container>
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="mb-12 border-b border-slate-200/40 pb-8">
            <span className="font-mono text-[9px] font-black uppercase tracking-widest text-pink-600 block mb-2">
              REGISTRY // NEURAL ARCHIVE DATABASE
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-none">
              Featured <span className="font-serif italic font-medium text-pink-600">Deployments</span>
            </h1>
            <p className="font-body text-base text-text-muted mt-3 font-semibold max-w-2xl">
              Systems architecture repository index displaying telemetry reports, compilation sizes, and interface layers active.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Project Register Rows (Columns: 5 of 12) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {projects.map((proj, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={proj.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left p-6 rounded-[24px] border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                      isActive 
                        ? 'bg-white/40 border-white shadow-glass scale-[1.02]' 
                        : 'bg-white/10 border-white/40 hover:bg-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <span 
                          className="font-mono text-xs font-black"
                          style={{ color: proj.color }}
                        >
                          {proj.id}
                        </span>
                        <span className="font-heading text-base font-black text-slate-800">
                          {proj.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 font-bold">
                        {proj.payloadSize}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Repository Spec Inspector (Columns: 7 of 12) */}
            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="glassmorphism p-8 rounded-[32px] border border-white/70 shadow-glass flex flex-col justify-between w-full relative overflow-hidden"
                >
                  <div className="animate-glass-sweep" />

                  {/* Inspector Header */}
                  <div>
                    <div className="flex justify-between items-center border-b border-slate-200/40 pb-4 mb-6">
                      <span 
                        className="font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/40 border border-white/60 shadow-sm"
                        style={{ color: projects[activeIndex].color }}
                      >
                        {projects[activeIndex].status}
                      </span>
                      <span className="font-mono text-[9px] text-slate-400 font-bold">
                        LOC: {projects[activeIndex].linesOfCode}
                      </span>
                    </div>

                    <span className="font-heading text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">
                      RUN-TIME: {projects[activeIndex].engineType}
                    </span>
                    <h3 className="font-heading text-2xl font-black text-slate-800 mb-4">
                      {projects[activeIndex].name}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed font-bold">
                      {projects[activeIndex].description}
                    </p>
                  </div>

                  {/* Dynamic Terminal compilation log */}
                  <div className="mt-8">
                    <span className="font-heading text-[10px] font-black uppercase tracking-widest text-slate-700 block mb-3">
                      Compilation Console Logs
                    </span>
                    <div className="bg-slate-900/90 text-slate-200 p-5 rounded-2xl font-mono text-[10px] space-y-1.5 border border-slate-700 shadow-inner">
                      {projects[activeIndex].telemetryLogs.map((log, lIdx) => (
                        <div key={lIdx} className="flex gap-2">
                          <span className="text-indigo-400 font-bold">&gt;</span>
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Corner Accent Decor */}
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-indigo-400/20 rounded-tr-[32px]" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-indigo-400/20 rounded-bl-[32px]" />
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </Container>
    </div>
  );
};
export default ProjectsWorkspace;
