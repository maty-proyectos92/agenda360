import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const UIContext = createContext(null);

const MOBILE_BREAKPOINT = 768;

function getIsDesktop() {
  return window.innerWidth >= MOBILE_BREAKPOINT;
}

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(getIsDesktop);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        setSidebarOpen(false);
      }
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  return (
    <UIContext.Provider value={{ sidebarOpen, setSidebarOpen, toggleSidebar }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI debe usarse dentro de UIProvider');
  }
  return context;
}
