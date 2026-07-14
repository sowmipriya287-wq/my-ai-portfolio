import React from 'react';
import { Contact } from './Contact';
import { Container } from '../ui/Container';

export const ContactWorkspace: React.FC = () => {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-transparent relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />

      <Container>
        <div className="max-w-5xl mx-auto mb-10 border-b border-slate-200/40 pb-8">
          <span className="font-mono text-[9px] font-black uppercase tracking-widest text-emerald-600 block mb-2">
            WORKSPACE // SECURE UPLINK ENDPOINT
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-none">
            Establish <span className="font-serif italic font-medium text-emerald-600">Uplink</span> Connection
          </h1>
          <p className="font-body text-base text-text-muted mt-3 font-semibold max-w-2xl">
            Commence secure TLS handshake. Connect with AION Core systems neural dispatcher to transmit messages or request developer configurations.
          </p>
        </div>
      </Container>

      {/* Render the full Contact module with waving robot arm */}
      <Contact />
    </div>
  );
};
export default ContactWorkspace;
