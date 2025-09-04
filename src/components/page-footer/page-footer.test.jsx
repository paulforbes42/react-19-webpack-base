import React from 'react';
import { render, screen } from '@testing-library/react';
import dayjs from 'dayjs';
import PageFooter from './page-footer';

describe('PageFooter', () => {
  it('should render the page footer', () => {
    const currentYear = dayjs().year();
    render(<PageFooter />);
    expect(screen.getByText(`${currentYear} React 19 Webpack Base. All rights reserved.`)).toBeInTheDocument();
  });
});