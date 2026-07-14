import React, { createContext, useContext, useState } from 'react';

export type ActiveView = 'home' | 'about' | 'skills' | 'projects' | 'timeline' | 'contact';

interface ViewContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const ViewConfigContext = createContext<ViewContextType | undefined>(undefined);

export const ViewConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>('home');

  return (
    <ViewConfigContext.Provider value={{ activeView, setActiveView }}>
      {children}
    </ViewConfigContext.Provider>
  );
};

export const useViewConfig = () => {
  const context = useContext(ViewConfigContext);
  if (!context) {
    throw new Error('useViewConfig must be used within a ViewConfigProvider');
  }
  return context;
};
