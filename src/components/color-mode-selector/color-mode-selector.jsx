import React, { useCallback, useContext } from 'react';

import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';

import { ColorModeContext } from '../../context/color-mode-context';

export default function ColorModeSelector() {
  const { theme, changeTheme } = useContext(ColorModeContext);

  const handleThemeChange = useCallback((newTheme) => {
    changeTheme(newTheme);
  }, [changeTheme]);

  return (
    <DropdownButton title={theme === 'light' ? 'Light' : 'Dark'}>
      <Dropdown.Item className={theme === 'light' ? 'active' : ''} onClick={() => handleThemeChange('light')}>Light</Dropdown.Item>
      <Dropdown.Item className={theme === 'dark' ? 'active' : ''} onClick={() => handleThemeChange('dark')}>Dark</Dropdown.Item>
    </DropdownButton>
  )
}