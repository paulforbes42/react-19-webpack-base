import { createBrowserRouter } from 'react-router';

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  createBrowserRouter: jest.fn(),
}));

jest.mock('./components/site-layout/site-layout', () => ({
  default: jest.fn(),
}));

describe('Routes', () => {
  it('should render the routes', async () => {
    await import('./routes');
    expect(createBrowserRouter).toHaveBeenCalled();
  });
});