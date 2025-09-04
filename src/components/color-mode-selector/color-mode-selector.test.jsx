import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ColorModeProvider } from '../../context/color-mode-context';
import ColorModeSelector from './color-mode-selector';

describe('ColorModeSelector', () => {
  it('should render the color mode selector', () => {
    render(
      <ColorModeProvider>
        <ColorModeSelector />
      </ColorModeProvider>
    );
    expect(screen.getByText('Light')).toBeInTheDocument();
  });

  it('should change the color mode', async () => {
    render(
      <ColorModeProvider>
        <ColorModeSelector />
      </ColorModeProvider>
    );

    await act(async () => {
      fireEvent.click(screen.getByText('Light'));
    });

    fireEvent.click(screen.getByText('Dark', { selector: 'a' }));
    expect(screen.getByText('Dark', { selector: 'button' })).toBeInTheDocument();

    fireEvent.click(screen.getByText('Light', { selector: 'a' }));
    expect(screen.getByText('Light', { selector: 'button' })).toBeInTheDocument();
  });
});