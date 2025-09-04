import React, { createContext, useEffect } from 'react';
import PropTypes from 'prop-types';

import useLocalStorage from '../hooks/use-local-storage/use-local-storage';

export const ColorModeContext = createContext();

export function ColorModeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  // Apply theme to document when it changes
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
  };

  const value = {
    theme,
    changeTheme,
  };

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  );
}

ColorModeProvider.propTypes = {
  children: PropTypes.node.isRequired
};