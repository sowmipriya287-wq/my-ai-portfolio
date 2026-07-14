import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export const AIAssistantOrb: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Hello! I'm AION. Ask me about our core modules, neural skills, or system diagnostics.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const quickPrompts = [
    'System stack?',
    'Show archives',
    'Diagnostic links?',
    'What is AION?',
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { sender: 'user', text, timestamp }]);
    setInputValue('');
    setIsTyping(true);

    // AI logic response simulation
    setTimeout(() => {
      let reply = '';
      const query = text.toLowerCase();

      if (query.includes('stack') || query.includes('skill') || query.includes('tech') || query.includes('system')) {
        reply = "Our core modules excel in Full-Stack AI engineering. The active system stack spans React 19, TypeScript, Tailwind CSS v4, AWS serverless nodes, Git repositories, Oracle PL/SQL index scripts, and Pinecone vector databases.";
      } else if (query.includes('archive') || query.includes('project') || query.includes('work')) {
        reply = "We host several deployed modules, including an autonomous voice Realtime API assistant, an HTML5 Canvas gate router chip visualizer, and a Pinecone vector memory search indexer. You can explore them in the Mission Archive above.";
      } else if (query.includes('diagnostic') || query.includes('link') || query.includes('contact') || query.includes('email')) {
        reply = "You can establish a communication link directly via email at developer@example.com, or transmit a message package through the Communication Hub form below!";
      } else if (query.includes('aion') || query.includes('who are you') || query.includes('what is')) {
        reply = "I am AION (AI Nexus Core), the central neural coordinator. I help visitors monitor logs, analyze sub-system modules, and navigate our interactive OS console.";
      } else {
        reply = "Interesting query! Feel free to ask about our system stack, project archives, or how to transmit a communication package below.";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: reply, timestamp }]);
      setIsTyping(false);
    }, 1100);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <>
      {/* 1. Floating AI Assistant Orb Button */}
      <motion.div
        style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          style={{
            background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)',
            boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)',
          }}
          className="w-14 h-14 rounded-full flex items-center justify-center text-white cursor-pointer relative group border border-white/20"
        >
          {isOpen ? <FiX size={22} /> : <FiMessageSquare size={22} />}
          
          {/* Pulsing outer aura ring */}
          <span className="absolute -inset-1 rounded-full border-2 border-indigo-400/20 animate-ping pointer-events-none" />
        </motion.button>
      </motion.div>

      {/* 2. Expanding Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              position: 'fixed',
              bottom: '5.5rem',
              right: '2rem',
              width: '340px',
              height: '460px',
              zIndex: 9998,
            }}
            className="glassmorphism rounded-custom-md shadow-glass border border-white/60 flex flex-col overflow-hidden"
          >
            {/* Header Section */}
            <div className="p-4 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <h4 className="font-heading text-xs font-black uppercase tracking-wider leading-none">
                    AION Core Agent
                  </h4>
                  <span className="text-[9px] text-cyan-100 font-semibold mt-1 block">Active Coordinator</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3.5 bg-white/20">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs font-body leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-500 text-white rounded-tr-none'
                        : 'bg-white text-slate-800 border border-white/70 rounded-tl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-text-muted mt-1 px-1 font-bold">{msg.timestamp}</span>
                </div>
              ))}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="bg-white border border-white/70 px-3 py-2.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestion Prompts */}
            <div className="p-3 border-t border-white/40 flex flex-wrap gap-1.5 bg-white/40">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p)}
                  className="px-2.5 py-1 text-[9px] rounded-full border border-white/80 bg-white/50 hover:border-indigo-400 hover:text-indigo-500 transition-all text-text-muted font-bold cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-white/40 bg-white/50 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Message AION..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-grow px-3 py-2 rounded-full border border-white/70 bg-white/30 text-xs focus:outline-none focus:border-indigo-400 focus:bg-white transition-all font-body text-slate-700 font-semibold"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center hover:opacity-90 hover:shadow-glow transition-all cursor-pointer shrink-0"
              >
                <FiSend size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistantOrb;
