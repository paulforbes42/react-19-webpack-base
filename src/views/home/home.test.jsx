import React from 'react';
import { render, screen } from '@testing-library/react';
import HomeView from './home';

describe('HomeView', () => {
  it('renders without crashing', () => {
    render(<HomeView />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });
});