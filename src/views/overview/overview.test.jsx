import React from 'react';
import { render, screen } from '@testing-library/react';
import OverviewView from './overview';

describe('OverviewView', () => {
  it('renders without crashing', () => {
    render(<OverviewView />);

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Phone')).toBeInTheDocument();
  });
});