import React from 'react';
import { Skills } from './Skills';
import { Container } from '../ui/Container';

export const SkillsWorkspace: React.FC = () => {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-transparent relative overflow-hidden">
      
      {/* Background visual accents */}
      <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />

      <Container>
        <div className="max-w-5xl mx-auto mb-10 border-b border-slate-200/40 pb-8">
          <span className="font-mono text-[9px] font-black uppercase tracking-widest text-cyan-600 block mb-2">
            WORKSPACE // NEURAL NETWORK LABORATORY
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-none">
            Computational <span className="font-serif italic font-medium text-cyan-600">Matrices</span>
          </h1>
          <p className="font-body text-base text-text-muted mt-3 font-semibold max-w-2xl">
            Interactive visualization of framework stacks and model-level execution layers. Hover to rotate vectors, click nodes to focus diagnostic specs.
          </p>
        </div>
      </Container>

      {/* Render the full 3D interactive sphere dashboard */}
      <Skills />
    </div>
  );
};
