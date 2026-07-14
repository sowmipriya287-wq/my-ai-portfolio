import React, { useEffect, useRef, useState } from 'react';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import { motion } from 'framer-motion';

export const AmbientSound: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);

  const startAmbientSynth = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      mainGain.connect(ctx.destination);
      gainNodeRef.current = mainGain;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(110, ctx.currentTime);
      filter.Q.setValueAtTime(6, ctx.currentTime);
      filter.connect(mainGain);
      filterRef.current = filter;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1 note
      osc1.connect(filter);
      osc1Ref.current = osc1;

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(55.3, ctx.currentTime); // detuned slightly
      osc2.connect(filter);
      osc2Ref.current = osc2;

      // Slow sweep modulator
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.06, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(40, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.start();
      osc2.start();
      lfo.start();

      mainGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5);
    } catch (e) {
      console.error('Failed to initialize ambient synth:', e);
    }
  };

  const stopAmbientSynth = () => {
    const gainNode = gainNodeRef.current;
    const ctx = audioCtxRef.current;
    if (gainNode && ctx) {
      gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setTimeout(() => {
        try {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          ctx.close();
        } catch (err) {}
        audioCtxRef.current = null;
        gainNodeRef.current = null;
      }, 900);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAmbientSynth();
      setIsPlaying(false);
    } else {
      startAmbientSynth();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        stopAmbientSynth();
      }
    };
  }, []);

  return (
    <motion.button
      onClick={toggleSound}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative z-50 flex items-center justify-center w-10 h-10 rounded-full border border-border-custom bg-surface cursor-pointer shadow-soft transition-colors ${
        isPlaying ? 'text-primary border-primary/30' : 'text-text-muted hover:text-text-main'
      }`}
      title={isPlaying ? 'Mute Ambient Sound' : 'Play Ambient Sound'}
    >
      {isPlaying ? <FiVolume2 size={18} /> : <FiVolumeX size={18} />}
    </motion.button>
  );
};
