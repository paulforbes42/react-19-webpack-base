import React from 'react';
import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import PageHeader from './page-header';

jest.mock('../site-settings/site-settings', () => {
  return function MockSiteSettings({ isDisplayed, onClose }) {
    if (!isDisplayed) return null;

    return (
      <div data-testid="site-settings">
        <div>Site Settings</div>
        <button
          className="btn-close"
          onClick={onClose}
          data-testid="site-settings-close"
        >
          ×
        </button>
      </div>
    );
  }
});

describe('PageHeader', () => {
  it('renders without crashing', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <PageHeader />
      </MemoryRouter>
    );
    expect(document.body).toBeInTheDocument();
  });

  it('renders the navbar with brand text', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <PageHeader />
      </MemoryRouter>
    );

    expect(screen.getByText('Welcome')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <PageHeader />
      </MemoryRouter>
    );

    expect(screen.getByText('Overview')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('has a settings button that can be clicked', async () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <PageHeader />
      </MemoryRouter>
    );

    const settingsButton = screen.getByText('Settings');
    expect(settingsButton).toBeInTheDocument();
    expect(settingsButton).toHaveAttribute('role', 'button');

    await fireEvent.click(settingsButton);
    expect(screen.getByText('Site Settings')).toBeInTheDocument();

    const closeButton = container.querySelector('.btn-close');
    await fireEvent.click(closeButton);
    expect(screen.queryByText('Site Settings')).not.toBeInTheDocument();
  });
});
