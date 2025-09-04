import React, { useContext, useEffect } from 'react';
import { render, screen } from '@testing-library/react';
import { ColorModeProvider, ColorModeContext } from './color-mode-context';
import useLocalStorage from '../hooks/use-local-storage/use-local-storage';

jest.mock('../hooks/use-local-storage/use-local-storage');

describe('ColorModeProvider', () => {
  it('renders with default theme', () => {
    useLocalStorage.mockReturnValue(['light', jest.fn()]);

    function TestComponent() {
      return (
        <ColorModeProvider>
          <div>Test Component</div>
        </ColorModeProvider>
      );
    }
    render(<TestComponent />);

    expect(document.documentElement.getAttribute('data-bs-theme')).toBe('light');
  });

  it('provides the theme to the context', () => {
    useLocalStorage.mockReturnValue(['dark', jest.fn()]);

    function TestComponent() {
      const { theme } = useContext(ColorModeContext);
      return <div>{theme}</div>;
    }
    render(
      <ColorModeProvider>
        <TestComponent />
      </ColorModeProvider>
    );
    expect(screen.getByText('dark')).toBeInTheDocument();
  });

  it('should change the theme', () => {
    const mockSetTheme = jest.fn();
    useLocalStorage.mockReturnValue(['dark', mockSetTheme]);
    function TestComponent() {
      const { theme, changeTheme } = useContext(ColorModeContext);
      useEffect(() => {
        changeTheme('light');
      }, []);
      return <div>{theme}</div>;
    }

    render(
      <ColorModeProvider>
        <TestComponent />
      </ColorModeProvider>
    );

    expect(mockSetTheme).toHaveBeenCalledWith('light');
  });

});