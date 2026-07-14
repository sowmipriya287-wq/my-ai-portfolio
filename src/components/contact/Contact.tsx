import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { ContactForm } from './ContactForm';
import { FiSend, FiMessageSquare, FiMail } from 'react-icons/fi';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export const Contact: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ai' | 'form'>('ai');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Hello! I am the AION System Coordinator. Requesting handshake... Establish a socket communication package link or transmit a message payload directly to the Core Architect.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [telemetry, setTelemetry] = useState({
    packetRate: 14.8,
    uplinkLoad: 24.5,
    secChannel: 'STABLE // TLS_1.3'
  });

  // Slowly fluctuate telemetry indicators
  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetry({
        packetRate: +(14.8 + Math.sin(Date.now() * 0.001) * 0.6).toFixed(1),
        uplinkLoad: +(24.5 + Math.cos(Date.now() * 0.0025) * 1.2).toFixed(1),
        secChannel: 'STABLE // TLS_1.3'
      });
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const quickQuestions = [
    'Synthesizer modules?',
    'Active deployments?',
    'Uplink data payload?',
    'System parameters?',
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { sender: 'user', text, timestamp }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const cleanText = text.toLowerCase();

      if (cleanText.includes('module') || cleanText.includes('skill') || cleanText.includes('tech') || cleanText.includes('stack')) {
        reply = "Our core modules excel in Full-Stack AI engineering. The active system stack spans React 19 concurrent loop controls, TypeScript strict compiler options, Tailwind CSS v4, AWS serverless gateways, Git automated triggers, Oracle PL/SQL stored routines, and Pinecone vector database mappings.";
      } else if (cleanText.includes('deployment') || cleanText.includes('archive') || cleanText.includes('project') || cleanText.includes('work')) {
        reply = "We maintain several deployed laboratory modules, including a websocket-based realtime voice synthesis agent, a GPU-accelerated canvas chip simulation visualizer, and a Pinecone vector memory search index. You can inspect them in the Mission Archive above.";
      } else if (cleanText.includes('payload') || cleanText.includes('email') || cleanText.includes('contact') || cleanText.includes('message')) {
        reply = "You can establish a communication link directly by transmitting data packets to developer@example.com, or switch to the 'Message Packet' tab here in this terminal to submit a direct message payload to the Core Architect.";
      } else if (cleanText.includes('system') || cleanText.includes('aion') || cleanText.includes('what is')) {
        reply = "I am AION (AI Nexus Core), the central system coordinator. I manage diagnostic console readouts, coordinate dynamic color flows, and respond to incoming user queries.";
      } else {
        reply = "Telemetry link operational. While my diagnostic loops compile, I suggest establishing a direct line to developer@example.com or submitting a transmission packet using our form tab.";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: reply, timestamp }]);
      setIsTyping(false);
    }, 1200);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <section id="contact" className="py-24 bg-transparent relative overflow-hidden">
      
      {/* Background neon dots & grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.015)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(99,102,241,0.015)_1.5px,transparent_1.5px)] [background-size:32px_32px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Communication Hub"
          subtitle="Transmit query packets directly to AION Core or toggle tabs to email the Core Architect."
        />

        <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
          
          {/* Left Column: Waving Robot avatar & Telemetry Diagnostics (Columns: 4 of 12) */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 glassmorphism border border-white/60 rounded-3xl shadow-glass relative">
            <div className="animate-glass-sweep" />

            <div>
              <div className="flex items-center gap-4 mb-8">
                
                {/* Waving Humanoid Avatar */}
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-white/60 border border-white flex items-center justify-center relative overflow-hidden shadow-sm">
                    <svg viewBox="0 0 100 100" className="w-10 h-10 overflow-visible">
                      {/* Face dome */}
                      <circle cx="50" cy="38" r="23" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.8" />
                      {/* Visor */}
                      <rect x="32" y="28" width="36" height="15" rx="7.5" fill="#0F172A" />
                      {/* Glowing eyes */}
                      <circle cx="42" cy="35" r="2.2" fill="#06B6D4" />
                      <circle cx="58" cy="35" r="2.2" fill="#06B6D4" />
                      
                      {/* Neck & Body */}
                      <rect x="46" y="60" width="8" height="10" fill="#94A3B8" />
                      <path d="M 32,70 L 68,70 L 60,95 L 40,95 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />

                      {/* Waving Arm */}
                      <motion.g 
                        animate={{ rotate: [0, -32, 0] }}
                        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                        style={{ transformOrigin: "68px 73px" }}
                      >
                        {/* Shoulder joint */}
                        <circle cx="68" cy="73" r="4.5" fill="#94A3B8" />
                        {/* Arm shaft */}
                        <line x1="68" y1="73" x2="80" y2="48" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
                        <line x1="68" y1="73" x2="80" y2="48" stroke="#94A3B8" strokeWidth="0.8" strokeLinecap="round" />
                        {/* Waving fingers */}
                        <path d="M 80,48 Q 86,40 88,36" stroke="#94A3B8" strokeWidth="1" strokeLinecap="round" fill="none" />
                        <path d="M 80,48 Q 90,46 92,40" stroke="#94A3B8" strokeWidth="1" strokeLinecap="round" fill="none" />
                      </motion.g>
                    </svg>
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
                </div>

                <div>
                  <h4 className="font-heading font-black text-slate-800 text-sm leading-none">AION Assistant</h4>
                  <p className="text-[9px] text-text-muted mt-1.5 font-bold uppercase tracking-wider">Node: Active // Socket</p>
                </div>
              </div>

              {/* Advanced Biometric Stats panel */}
              <div className="bg-white/40 border border-white/60 p-4 rounded-2xl flex flex-col gap-3 mb-8">
                <span className="font-heading text-[8px] font-black text-indigo-500 uppercase tracking-widest block">
                  Uplink Telemetry
                </span>
                <div className="flex justify-between items-center text-[10px] font-mono font-bold text-slate-500 border-b border-slate-200/50 pb-2">
                  <span>PACKETS RATE:</span>
                  <span className="text-slate-800">{telemetry.packetRate} p/s</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono font-bold text-slate-500 border-b border-slate-200/50 pb-2">
                  <span>UPLINK LOAD:</span>
                  <span className="text-slate-800">{telemetry.uplinkLoad}%</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono font-bold text-slate-500">
                  <span>ENCRYPTION:</span>
                  <span className="text-slate-800">{telemetry.secChannel}</span>
                </div>
              </div>
            </div>

            {/* Toggle Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setActiveTab('ai')}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-heading text-[10px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                  activeTab === 'ai'
                    ? 'bg-gradient-to-r from-indigo-400 to-cyan-400 text-white shadow-soft border-transparent'
                    : 'border-white/60 bg-white/20 text-slate-700 hover:bg-white/40'
                }`}
              >
                <FiMessageSquare size={13} />
                Transmitter Chat
              </button>
              <button
                onClick={() => setActiveTab('form')}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-heading text-[10px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                  activeTab === 'form'
                    ? 'bg-gradient-to-r from-indigo-400 to-cyan-400 text-white shadow-soft border-transparent'
                    : 'border-white/60 bg-white/20 text-slate-700 hover:bg-white/40'
                }`}
              >
                <FiMail size={13} />
                Message Packet
              </button>
            </div>

            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-slate-200/50 rounded-tl-3xl" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-slate-200/50 rounded-br-3xl" />
          </div>

          {/* Right Column: AI Terminal / Mail Packet Form (Columns: 8 of 12) */}
          <div className="lg:col-span-8 flex flex-col glassmorphism border border-white/60 rounded-3xl shadow-glass overflow-hidden min-h-[460px] relative">
            <div className="animate-glass-sweep" />

            <AnimatePresence mode="wait">
              {activeTab === 'ai' ? (
                <motion.div
                  key="ai-chat"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col flex-grow h-full justify-between"
                >
                  {/* Chat messages */}
                  <div className="flex-grow p-6 overflow-y-auto max-h-[310px] flex flex-col gap-4 font-body text-sm bg-white/20">
                    {messages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex flex-col ${
                          msg.sender === 'user' ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`max-w-[80%] p-3.5 rounded-2xl font-bold leading-relaxed shadow-sm ${
                            msg.sender === 'user'
                              ? 'bg-indigo-500 text-white rounded-tr-none'
                              : 'bg-white border border-white/70 text-slate-800 rounded-tl-none'
                          }`}
                        >
                          <p className="m-0">{msg.text}</p>
                        </div>
                        <span className="text-[9px] text-text-muted mt-1 px-1 font-bold">
                          {msg.timestamp}
                        </span>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex flex-col items-start">
                        <div className="bg-white border border-white/70 p-3.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Suggestion Prompts */}
                  <div className="p-4 border-t border-slate-200/50 flex flex-wrap gap-2 bg-white/40">
                    {quickQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(q)}
                        className="px-3.5 py-1.5 text-[10px] rounded-full border border-white/80 hover:border-indigo-400 hover:text-indigo-500 transition-all text-text-muted font-black uppercase tracking-wider bg-white/60 shadow-sm cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  {/* Input Box */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage(inputValue);
                    }}
                    className="p-4 border-t border-slate-200/50 flex items-center gap-3 bg-white/50"
                  >
                    <input
                      type="text"
                      placeholder="Ask AION agent..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="flex-grow px-4 py-2.5 rounded-full border border-white/70 bg-white/30 text-sm text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white transition-all font-body font-semibold shadow-sm"
                    />
                    <button
                      type="submit"
                      className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center hover:opacity-90 hover:shadow-glow transition-all cursor-pointer shrink-0"
                    >
                      <FiSend size={15} />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="email-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-8 flex flex-col justify-center flex-grow bg-white/20"
                >
                  <ContactForm />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Corner Accents */}
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-slate-200/50 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-slate-200/50 rounded-bl-3xl" />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Contact;
