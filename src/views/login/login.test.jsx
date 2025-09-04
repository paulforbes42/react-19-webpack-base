import React from 'react';
import { render, screen } from '@testing-library/react';
import LoginView from './login';

describe('LoginView', () => {
  it('renders without crashing', () => {
    render(<LoginView />);

    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Password')).toBeInTheDocument();
  });
});