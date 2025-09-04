import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import SiteLayout from './site-layout';

jest.mock('../page-header/page-header', () => {
  return function MockPageHeader() {
    return <div>Mock Page Header</div>;
  };
});

jest.mock('../page-footer/page-footer', () => {
  return function MockPageFooter() {
    return <div>Mock Page Footer</div>;
  };
});

describe('SiteLayout', () => {
  it('should render the site layout with outlet content', () => {

    function TestRoute() {
      return <div>Test Route</div>;
    }

    render(
      <div>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<SiteLayout />}>
              <Route index element={<TestRoute />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </div>
    );

    expect(screen.getByText('Mock Page Header')).toBeInTheDocument();
    expect(screen.getByText('Mock Page Footer')).toBeInTheDocument();
    expect(screen.getByText('Test Route')).toBeInTheDocument();
  });
});