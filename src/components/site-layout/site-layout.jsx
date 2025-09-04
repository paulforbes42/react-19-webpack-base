import React from 'react';

import { Outlet } from 'react-router';

import PageFooter from '../page-footer/page-footer';
import PageHeader from '../page-header/page-header';

export default function SiteLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <header>
        <PageHeader />
      </header>
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <footer className="mt-auto p-2 border-top">
        <PageFooter />
      </footer>
    </div>
  );
}