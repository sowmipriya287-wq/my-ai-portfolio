import React from 'react';
import { UniverseTimeline } from './UniverseTimeline';
import { Container } from '../ui/Container';

export const TimelineWorkspace: React.FC = () => {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-transparent relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-pink-400/10 blur-3xl pointer-events-none" />

      <Container>
        <div className="max-w-5xl mx-auto mb-10 border-b border-slate-200/40 pb-8">
          <span className="font-mono text-[9px] font-black uppercase tracking-widest text-indigo-600 block mb-2">
            WORKSPACE // TIMELINE RELEASE REGISTRY
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-none">
            Release <span className="font-serif italic font-medium text-indigo-600">Architectures</span>
          </h1>
          <p className="font-body text-base text-text-muted mt-3 font-semibold max-w-2xl">
            Chronological stages mapping the AI compilation pipelines, interface layers development cycle, and automated DevOps edge scripts.
          </p>
        </div>
      </Container>

      {/* Render the full Universe Timeline with wavy lines */}
      <UniverseTimeline />
    </div>
  );
};
export default TimelineWorkspace;
