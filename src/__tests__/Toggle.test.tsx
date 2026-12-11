import { fireEvent, render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Toggle from '../components/primitives/Toggle/Toggle';

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
});

describe('Toggle', () => {
  it('renders as an unchecked switch by default', () => {
    render(<Toggle aria-label="Feature" />);

    const toggle = screen.getByRole('switch', { name: 'Feature' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(toggle).toHaveClass('toggle--md', 'toggle--default', 'toggle--off');
  });

  it('preserves controlled state until the parent updates it', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Toggle aria-label="Controlled" checked={false} onChange={onChange} />
    );
    const toggle = screen.getByRole('switch', { name: 'Controlled' });

    fireEvent.click(toggle);

    expect(onChange).toHaveBeenCalledWith(true);
    expect(toggle).toHaveAttribute('aria-checked', 'false');

    rerender(<Toggle aria-label="Controlled" checked onChange={onChange} />);

    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  it('supports uncontrolled defaultChecked behavior', () => {
    render(<Toggle aria-label="Uncontrolled" defaultChecked />);
    const toggle = screen.getByRole('switch', { name: 'Uncontrolled' });

    expect(toggle).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('responds to parent-driven controlled updates', () => {
    const { rerender } = render(<Toggle aria-label="Parent controlled" checked={false} />);
    const toggle = screen.getByRole('switch', { name: 'Parent controlled' });

    rerender(<Toggle aria-label="Parent controlled" checked />);

    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(toggle).toHaveClass('toggle--on');
  });

  it('calls change and legacy toggle callbacks with the next state', () => {
    const onChange = vi.fn();
    const onToggle = vi.fn();
    render(
      <Toggle aria-label="Callbacks" onChange={onChange} onToggle={onToggle} initialState />
    );

    fireEvent.click(screen.getByRole('switch', { name: 'Callbacks' }));

    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange).toHaveBeenCalledWith(false);
    expect(onToggle).toHaveBeenCalledOnce();
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it('associates the label and description with the switch', () => {
    render(<Toggle id="notifications" label="Notifications" description="Receive updates" />);

    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    expect(toggle).toHaveAttribute('id', 'notifications');
    expect(toggle).toHaveAccessibleDescription('Receive updates');
    expect(screen.getByText('Notifications')).toHaveAttribute('for', 'notifications');
  });

  it('forwards its ref to the native button', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Toggle ref={ref} aria-label="Ref target" />);

    expect(ref.current).toBe(screen.getByRole('switch', { name: 'Ref target' }));
  });

  it('does not activate when disabled', () => {
    const onChange = vi.fn();
    render(<Toggle aria-label="Disabled" disabled onChange={onChange} />);
    const toggle = screen.getByRole('switch', { name: 'Disabled' });

    fireEvent.click(toggle);

    expect(toggle).toBeDisabled();
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('supports native keyboard focus and button activation', () => {
    const onChange = vi.fn();
    render(<Toggle aria-label="Keyboard" onChange={onChange} />);
    const toggle = screen.getByRole('switch', { name: 'Keyboard' });

    expect(toggle.tagName).toBe('BUTTON');
    toggle.focus();
    expect(toggle).toHaveFocus();

    fireEvent.keyDown(toggle, { key: ' ', code: 'Space' });
    fireEvent.keyUp(toggle, { key: ' ', code: 'Space' });
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('preserves variants and sizes', () => {
    render(
      <Toggle aria-label="Visual variant" variant="square" size="lg" className="custom-toggle" />
    );

    expect(screen.getByRole('switch', { name: 'Visual variant' })).toHaveClass(
      'toggle--square',
      'toggle--lg',
      'custom-toggle'
    );
  });

  it('disables motion transitions when reduced motion is requested', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(<Toggle aria-label="Reduced motion" />);
    const toggle = screen.getByRole('switch', { name: 'Reduced motion' });
    const track = container.querySelector('.toggle__track');

    expect(toggle).toHaveAttribute('data-transition', JSON.stringify({ duration: 0 }));
    expect(track).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0, ease: 'easeInOut' })
    );
  });
});
