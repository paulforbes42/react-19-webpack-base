import React from 'react';
import { render, screen } from '@testing-library/react';
import { ColorModeProvider } from '../../context/color-mode-context';
import SiteSettings from './site-settings';
import ColorModeSelector from '../color-mode-selector/color-mode-selector';

jest.mock('react-bootstrap/Offcanvas', () => {
  const Offcanvas = function Offcanvas({ children }) { return <div>{children}</div>; };
  Offcanvas.Header = function OffcanvasHeader({ children }) { return <div>{children}</div>; };
  Offcanvas.Body = function OffcanvasBody({ children }) { return <div>{children}</div>; };
  Offcanvas.Title = function OffcanvasTitle({ children }) { return <div>{children}</div>; };
  return Offcanvas;
});

jest.mock('../color-mode-selector/color-mode-selector');

describe('SiteSettings', () => {
  it('should render the site settings', () => {
    render(
      <ColorModeProvider>
        <SiteSettings isDisplayed={false} onClose={jest.fn()} />
      </ColorModeProvider>
    );
    expect(screen.getByText('Site Settings')).toBeInTheDocument();
    expect(ColorModeSelector).toHaveBeenCalled();
  });
});