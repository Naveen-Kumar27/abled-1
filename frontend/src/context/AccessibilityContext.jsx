import React, { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('a11y-dark') === 'true');
  const [largeFont, setLargeFont] = useState(() => localStorage.getItem('a11y-font') === 'true');
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('a11y-contrast') === 'true');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) { root.setAttribute('data-theme', 'dark'); }
    else { root.removeAttribute('data-theme'); }
    localStorage.setItem('a11y-dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (largeFont) { root.setAttribute('data-font-size', 'large'); }
    else { root.removeAttribute('data-font-size'); }
    localStorage.setItem('a11y-font', largeFont);
  }, [largeFont]);

  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) { root.setAttribute('data-contrast', 'high'); }
    else { root.removeAttribute('data-contrast'); }
    localStorage.setItem('a11y-contrast', highContrast);
  }, [highContrast]);

  return (
    <AccessibilityContext.Provider value={{ darkMode, setDarkMode, largeFont, setLargeFont, highContrast, setHighContrast }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => useContext(AccessibilityContext);
