import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface AppWindow {
  id: string;
  title: string;
  component: React.FC;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  icon?: ReactNode;
  props?: any;
}

interface WindowManagerContextType {
  windows: AppWindow[];
  openWindow: (id: string, title: string, component: React.FC<any>, icon?: ReactNode, props?: any) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  toggleWindow: (id: string) => void;
}

const WindowManagerContext = createContext<WindowManagerContextType | undefined>(undefined);

export const WindowManagerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<AppWindow[]>([]);
  const [maxZIndex, setMaxZIndex] = useState(10);

  const openWindow = (id: string, title: string, component: React.FC<any>, icon?: ReactNode, props?: any) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        if (existing.isMinimized) {
          return prev.map((w) =>
            w.id === id ? { ...w, isMinimized: false, zIndex: maxZIndex + 1 } : w
          );
        }
        return prev.map((w) =>
          w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w
        );
      }
      return [
        ...prev,
        { id, title, component, isOpen: true, isMinimized: false, isMaximized: false, zIndex: maxZIndex + 1, icon, props },
      ];
    });
    setMaxZIndex((prev) => prev + 1);
  };

  const closeWindow = (id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
  };

  const maximizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  };

  const focusWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w))
    );
    setMaxZIndex((prev) => prev + 1);
  };

  const toggleWindow = (id: string) => {
    setWindows((prev) => {
      const window = prev.find(w => w.id === id);
      if (!window) return prev;
      
      // If it's the top window and not minimized, minimize it
      const isTopWindow = window.zIndex === Math.max(...prev.map(w => w.zIndex));
      
      if (isTopWindow && !window.isMinimized) {
        return prev.map(w => w.id === id ? { ...w, isMinimized: true } : w);
      }
      
      // Otherwise restore/focus it
      setMaxZIndex(z => z + 1);
      return prev.map(w => 
        w.id === id ? { ...w, isMinimized: false, zIndex: maxZIndex + 1 } : w
      );
    });
  };

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
        toggleWindow
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  );
};

export const useWindowManager = () => {
  const context = useContext(WindowManagerContext);
  if (!context) {
    throw new Error('useWindowManager must be used within a WindowManagerProvider');
  }
  return context;
};
