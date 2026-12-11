import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../components/primitives';
import { createRef } from 'react';

describe('Button', () => {
  it('renders children and responds to click', () => {
    const handle = vi.fn();
    render(<Button onClick={handle}>Click me</Button>);
    const btn = screen.getByText('Click me');
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
    expect(handle).toHaveBeenCalled();
  });

  it('forwards native accessibility attributes, disabled state, and refs', () => {
    const handle = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button
        ref={ref}
        aria-label="Save changes"
        aria-describedby="save-help"
        disabled
        onClick={handle}
      >
        Save
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Save changes' });
    expect(button).toHaveAttribute('aria-describedby', 'save-help');
    expect(button).toBeDisabled();
    expect(ref.current).toBe(button);

    fireEvent.click(button);
    expect(handle).not.toHaveBeenCalled();
  });
});
