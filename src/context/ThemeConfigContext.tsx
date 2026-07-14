import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemePreset = 'morning' | 'afternoon' | 'night' | 'spring-bloom' | 'cyber-sunset' | 'aurora-borealis';
export type WeatherState = 'clear' | 'rain' | 'wind' | 'starry';
export type SpeedState = 'slow' | 'normal' | 'fast';

interface ThemeConfig {
  preset: ThemePreset;
  weather: WeatherState;
  particleSpeed: SpeedState;
  timeOfDay: 'morning' | 'afternoon' | 'night';
  isAutoTime: boolean;
}

interface ThemeConfigContextType {
  config: ThemeConfig;
  setPreset: (preset: ThemePreset) => void;
  setWeather: (weather: WeatherState) => void;
  setParticleSpeed: (speed: SpeedState) => void;
  setTimeOfDay: (time: 'morning' | 'afternoon' | 'night') => void;
  setAutoTime: (auto: boolean) => void;
  resetAll: () => void;
}

const ThemeConfigContext = createContext<ThemeConfigContextType | undefined>(undefined);

export const ThemeConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preset, setPresetState] = useState<ThemePreset>('morning');
  const [weather, setWeather] = useState<WeatherState>('clear');
  const [particleSpeed, setParticleSpeed] = useState<SpeedState>('slow');
  const [timeOfDay, setTimeOfDayState] = useState<'morning' | 'afternoon' | 'night'>('morning');
  const [isAutoTime, setAutoTime] = useState<boolean>(true);

  // Automatically detect time of day if set to auto
  useEffect(() => {
    if (!isAutoTime) return;

    const detectTimeOfDay = () => {
      const hours = new Date().getHours();
      let detectedTime: 'morning' | 'afternoon' | 'night' = 'morning';

      if (hours >= 6 && hours < 12) {
        detectedTime = 'morning';
      } else if (hours >= 12 && hours < 18) {
        detectedTime = 'afternoon';
      } else {
        detectedTime = 'night';
      }

      setTimeOfDayState(detectedTime);
      setPresetState(detectedTime);
    };

    detectTimeOfDay();
    const interval = setInterval(detectTimeOfDay, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [isAutoTime]);

  const setPreset = (newPreset: ThemePreset) => {
    setPresetState(newPreset);
    setAutoTime(false);
    
    // Sync time of day state to closest matching preset
    if (newPreset === 'morning') setTimeOfDayState('morning');
    else if (newPreset === 'afternoon') setTimeOfDayState('afternoon');
    else if (newPreset === 'night') setTimeOfDayState('night');
  };

  const setTimeOfDay = (newTime: 'morning' | 'afternoon' | 'night') => {
    setTimeOfDayState(newTime);
    setPresetState(newTime);
    setAutoTime(false);
  };

  const resetAll = () => {
    setAutoTime(true);
    setWeather('clear');
    setParticleSpeed('slow');
  };

  const value: ThemeConfigContextType = {
    config: {
      preset,
      weather,
      particleSpeed,
      timeOfDay,
      isAutoTime,
    },
    setPreset,
    setWeather,
    setParticleSpeed,
    setTimeOfDay,
    setAutoTime,
    resetAll,
  };

  return (
    <ThemeConfigContext.Provider value={value}>
      {children}
    </ThemeConfigContext.Provider>
  );
};

export const useThemeConfig = () => {
  const context = useContext(ThemeConfigContext);
  if (context === undefined) {
    throw new Error('useThemeConfig must be used within a ThemeConfigProvider');
  }
  return context;
};
