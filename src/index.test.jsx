import { createRoot } from 'react-dom/client';

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(),
}));

jest.mock('./main.scss', () => ({
  default: jest.fn(),
}));

jest.mock('./routes', () => ({
  default: jest.fn(),
}));

describe('Index', () => {
  it('should render the routes', async () => {
    const renderMock = jest.fn();
    createRoot.mockReturnValue({
      render: renderMock,
    });
    await import('./index');
    expect(createRoot).toHaveBeenCalled();
    expect(renderMock).toHaveBeenCalled();
  });
});