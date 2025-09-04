import React, {
  useEffect,
} from 'react';
import { render, screen } from '@testing-library/react';
import useLocalStorage from './use-local-storage';

describe('useLocalStorage', () => {
  it('should return the value from localStorage', () => {
    function TestComponent() {
      const [value] = useLocalStorage('test', 'test1');
      return <div>{value}</div>;
    }

    render(<TestComponent />);
    expect(screen.getByText('test1')).toBeInTheDocument();
  });

  it('should set the value in localStorage', () => {
    function TestComponent() {
      const [value, setValue] = useLocalStorage('test', 'test1');
      useEffect(() => {
        setValue('test2');
      }, []);
      return <div>{value}</div>;
    }

    render(<TestComponent />);
    expect(screen.getByText('test2')).toBeInTheDocument();
  });
});