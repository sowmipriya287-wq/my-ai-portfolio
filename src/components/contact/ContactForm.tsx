import React from 'react';
import { Input } from '../ui/Input';

export const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <Input label="Transmitter Identifier (Name)" type="text" placeholder="Your Name / Organization" required />
      <Input label="Return Signal Endpoint (Email)" type="email" placeholder="you@domain.com" required />
      
      <div className="flex flex-col gap-1.5 w-full">
        <label className="font-heading text-xs font-bold uppercase tracking-wider text-slate-600">
          Message Packet Payload
        </label>
        <textarea
          rows={4}
          placeholder="Enter transmission data payload here..."
          className="px-4 py-2.5 rounded-xl border border-white/70 bg-white/30 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white transition-all font-body font-semibold shadow-sm"
          required
        />
      </div>
      
      <button 
        type="submit" 
        className="mt-2 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full font-heading text-[10px] font-black uppercase tracking-wider shadow-md hover:shadow-glow cursor-pointer transition-all w-full text-center"
      >
        Transmit Message Packet
      </button>
    </form>
  );
};

export default ContactForm;
