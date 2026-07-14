import React, { useState } from 'react';
import { useThemeConfig } from '../../context/ThemeConfigContext';
import type { ThemePreset, WeatherState, SpeedState } from '../../context/ThemeConfigContext';
import { Container } from './Container';

export const AIConsole: React.FC = () => {
  const { config, setPreset, setWeather, setParticleSpeed, resetAll } = useThemeConfig();
  const [activeTab, setActiveTab] = useState<'themes' | 'weather' | 'diagnostics'>('themes');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'AION Core booted successfully.',
    'Establishing socket handshake... OK',
    'Semantic Pinecone indexes: 148,291 loaded.',
    'Ambient synthesizer initialized on sub-channel A1.'
  ]);
  const [userInput, setUserInput] = useState('');

  // Preset button themes list
  const themePresets: { id: ThemePreset; name: string; desc: string; colors: string }[] = [
    { id: 'morning', name: 'Morning Aura', desc: 'Soft blush pinks and peach gold.', colors: 'from-[#FFF1F2] to-[#FFEDD5]' },
    { id: 'afternoon', name: 'Noon Breeze', desc: 'Light powder blue, aqua, and mint.', colors: 'from-[#E0F2FE] to-[#ECFDF5]' },
    { id: 'night', name: 'Vesper Light', desc: 'Cool lavenders and soft corals.', colors: 'from-[#EEF2FF] to-[#FEE2E2]' },
    { id: 'spring-bloom', name: 'Spring Bloom', desc: 'Soft pinks, gold, and lavender.', colors: 'from-[#FFF1F2] to-[#EEF2FF]' },
    { id: 'cyber-sunset', name: 'Sunset Glare', desc: 'Warm peaches, corals, and violet.', colors: 'from-[#FFEDD5] to-[#F5F3FF]' },
    { id: 'aurora-borealis', name: 'Aurora Glow', desc: 'Luminous aquas and mint green.', colors: 'from-[#ECFEFF] to-[#ECFDF5]' }
  ];

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const cmd = userInput.toLowerCase().trim();
    let reply = '';

    if (cmd.includes('clear') || cmd.includes('reset')) {
      resetAll();
      reply = 'System reset. Restored default automatic clock presets and clear skies.';
    } else if (cmd.includes('morning')) {
      setPreset('morning');
      reply = 'Manual override active: Core preset locked to Morning Aura.';
    } else if (cmd.includes('noon') || cmd.includes('afternoon')) {
      setPreset('afternoon');
      reply = 'Manual override active: Core preset locked to Noon Breeze.';
    } else if (cmd.includes('night') || cmd.includes('vesper')) {
      setPreset('night');
      reply = 'Manual override active: Core preset locked to Vesper Light.';
    } else if (cmd.includes('spring')) {
      setPreset('spring-bloom');
      reply = 'Manual override active: Core preset locked to Spring Bloom.';
    } else if (cmd.includes('sunset')) {
      setPreset('cyber-sunset');
      reply = 'Manual override active: Core preset locked to Sunset Glare.';
    } else if (cmd.includes('aurora')) {
      setPreset('aurora-borealis');
      reply = 'Manual override active: Core preset locked to Aurora Glow.';
    } else if (cmd.includes('rain')) {
      setWeather('rain');
      reply = 'Environment updated: Ambient rain enabled.';
    } else if (cmd.includes('wind') || cmd.includes('breeze')) {
      setWeather('wind');
      reply = 'Environment updated: Ambient wind breeze enabled.';
    } else if (cmd.includes('star') || cmd.includes('clear') || cmd.includes('sparkle')) {
      setWeather('clear');
      reply = 'Environment updated: Clear starry skies enabled.';
    } else if (cmd.includes('fast')) {
      setParticleSpeed('fast');
      reply = 'Particle accelerator status: High frequency speed activated.';
    } else if (cmd.includes('slow') || cmd.includes('calm')) {
      setParticleSpeed('slow');
      reply = 'Particle accelerator status: Low frequency speed activated.';
    } else {
      reply = `Unknown directive: "${userInput}". Try typing "morning", "sunset", "rain", "wind", or "reset".`;
    }

    setTerminalLogs(prev => [...prev, `> ${userInput}`, `System response: ${reply}`]);
    setUserInput('');
  };

  return (
    <section id="ai-console" className="py-24 bg-transparent relative">
      <Container>
        <div className="max-w-4xl mx-auto glassmorphism border border-white/70 rounded-custom-lg shadow-glass overflow-hidden relative group">
          {/* Shine swept overlay */}
          <div className="animate-glass-sweep" />

          {/* Console Header Bar */}
          <div className="p-5 border-b border-white/50 bg-white/30 flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
              <div>
                <h4 className="font-heading text-xs font-black uppercase tracking-widest text-slate-800 leading-none">
                  AION Executive System Portal
                </h4>
                <span className="text-[8px] font-black text-text-muted mt-1 uppercase tracking-wider block">
                  Interactive UI Presets & Subsystems
                </span>
              </div>
            </div>

            {/* Tab Controllers */}
            <div className="flex gap-1.5 bg-slate-200/50 p-1 rounded-full border border-white/60">
              <button 
                onClick={() => setActiveTab('themes')}
                className={`px-4 py-1.5 rounded-full font-heading text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'themes' ? 'bg-white text-indigo-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Aura Themes
              </button>
              <button 
                onClick={() => setActiveTab('weather')}
                className={`px-4 py-1.5 rounded-full font-heading text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'weather' ? 'bg-white text-indigo-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Weather Engine
              </button>
              <button 
                onClick={() => setActiveTab('diagnostics')}
                className={`px-4 py-1.5 rounded-full font-heading text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'diagnostics' ? 'bg-white text-indigo-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Terminal Output
              </button>
            </div>
          </div>

          {/* Console Main Body */}
          <div className="p-8">
            {activeTab === 'themes' && (
              <div>
                <p className="font-body text-xs text-text-muted mb-6 font-semibold uppercase tracking-wider">
                  Select a live aura preset to manually morph the website canvas styling:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {themePresets.map((preset) => {
                    const isSelected = config.preset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => setPreset(preset.id)}
                        className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 h-28 cursor-pointer relative overflow-hidden group/btn ${
                          isSelected 
                            ? 'bg-white border-indigo-400 ring-4 ring-indigo-50 shadow-soft' 
                            : 'border-white/60 bg-white/20 hover:bg-white/40'
                        }`}
                      >
                        <div className="flex justify-between items-start w-full z-10">
                          <span className="font-heading text-xs font-black text-slate-800 uppercase tracking-wider">
                            {preset.name}
                          </span>
                          <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${preset.colors} border border-white/60 shadow-sm`} />
                        </div>
                        <span className="text-[10px] text-text-muted leading-tight font-semibold mt-auto z-10">
                          {preset.desc}
                        </span>
                        
                        {/* Micro sweep shine on hover */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'weather' && (
              <div>
                <p className="font-body text-xs text-text-muted mb-6 font-semibold uppercase tracking-wider">
                  Tweak ambient physics, precipitation overlay, and flow speeds:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Weather Presets */}
                  <div className="flex flex-col gap-3">
                    <span className="font-heading text-[10px] font-black uppercase tracking-widest text-slate-700">
                      Precipitation Simulator
                    </span>
                    <div className="grid grid-cols-3 gap-3">
                      {(['clear', 'rain', 'wind'] as WeatherState[]).map((w) => {
                        const isSelected = config.weather === w;
                        return (
                          <button
                            key={w}
                            onClick={() => setWeather(w)}
                            className={`py-3 rounded-xl border font-heading text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-white border-indigo-400 text-indigo-500 shadow-sm ring-2 ring-indigo-50'
                                : 'border-white/60 bg-white/20 hover:bg-white/40 text-slate-600'
                            }`}
                          >
                            {w === 'clear' ? 'Starry' : w}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Flow Speed Accelerator */}
                  <div className="flex flex-col gap-3">
                    <span className="font-heading text-[10px] font-black uppercase tracking-widest text-slate-700">
                      Background Flow Speed
                    </span>
                    <div className="grid grid-cols-3 gap-3">
                      {(['slow', 'normal', 'fast'] as SpeedState[]).map((speed) => {
                        const isSelected = config.particleSpeed === speed;
                        return (
                          <button
                            key={speed}
                            onClick={() => setParticleSpeed(speed)}
                            className={`py-3 rounded-xl border font-heading text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-white border-indigo-400 text-indigo-500 shadow-sm ring-2 ring-indigo-50'
                                : 'border-white/60 bg-white/20 hover:bg-white/40 text-slate-600'
                            }`}
                          >
                            {speed}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'diagnostics' && (
              <div className="flex flex-col gap-4">
                {/* Simulated Diagnostic Output */}
                <div className="bg-slate-900/90 rounded-2xl p-5 font-mono text-[10px] text-emerald-400 leading-relaxed max-h-[160px] overflow-y-auto border border-slate-950/20 shadow-inner">
                  {terminalLogs.map((log, idx) => (
                    <div key={idx} className="mb-1">
                      {log}
                    </div>
                  ))}
                </div>

                {/* Input Prompt Form */}
                <form onSubmit={handleCommandSubmit} className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Ask AION to override configuration (e.g. 'sunset', 'rain', 'reset')..."
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="flex-grow px-4 py-2.5 rounded-full border border-white/60 bg-white/20 font-mono text-xs focus:outline-none focus:border-indigo-400 focus:bg-white transition-all text-slate-700"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full font-heading text-[10px] font-bold uppercase tracking-wider shadow-md hover:shadow-glow cursor-pointer transition-all shrink-0"
                  >
                    Transmit
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Core Footer stats */}
          <div className="px-8 py-4 border-t border-white/40 bg-white/20 flex justify-between items-center text-[9px] font-bold text-text-muted uppercase tracking-widest flex-wrap gap-4">
            <div>Vector Stream: <span className="text-indigo-500">Online</span></div>
            <div>Latency Sweep: <span className="text-indigo-500">8.42ms</span></div>
            <div>Diagnostics: <span className="text-indigo-500">Nominal</span></div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default AIConsole;
