import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Checkbox from '../components/primitives/Checkbox/Checkbox';

describe('Checkbox', () => {
  it('renders a native checkbox with its label', () => {
    render(<Checkbox label="Test Checkbox" />);

    expect(screen.getByRole('checkbox', { name: 'Test Checkbox' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('associates the label and description with the input', () => {
    render(<Checkbox id="terms" label="Accept terms" description="Required for registration" />);

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });

    expect(checkbox).toHaveAttribute('id', 'terms');
    expect(checkbox).toHaveAccessibleDescription('Required for registration');
    expect(screen.getByText('Required for registration')).toHaveAttribute(
      'id',
      'terms-description'
    );
  });

  it('preserves controlled checked state until the parent updates it', () => {
    const handleChange = vi.fn();
    const { rerender } = render(
      <Checkbox label="Controlled" checked={false} onChange={handleChange} />
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Controlled' });
    fireEvent.click(checkbox);

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(checkbox).not.toBeChecked();

    rerender(<Checkbox label="Controlled" checked onChange={handleChange} />);

    expect(checkbox).toBeChecked();
  });

  it('updates its native and visual state when used uncontrolled', () => {
    const { container } = render(<Checkbox label="Uncontrolled" defaultChecked />);
    const checkbox = screen.getByRole('checkbox', { name: 'Uncontrolled' });

    expect(checkbox).toBeChecked();
    expect(container.querySelector('.checkbox__box')).toHaveClass('checkbox__box--checked');

    fireEvent.click(checkbox);

    expect(checkbox).not.toBeChecked();
    expect(container.querySelector('.checkbox__box')).not.toHaveClass('checkbox__box--checked');
  });

  it('passes a real input change event to onChange', () => {
    const receivedEvent = vi.fn();
    let eventCurrentTarget: EventTarget | null = null;
    render(
      <Checkbox
        label="Terms"
        onChange={(event) => {
          eventCurrentTarget = event.currentTarget;
          receivedEvent(event);
        }}
      />
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Terms' });

    fireEvent.click(screen.getByText('Terms'));

    expect(receivedEvent).toHaveBeenCalledTimes(1);
    const event = receivedEvent.mock.calls[0][0];
    expect(event.target).toBe(checkbox);
    expect(eventCurrentTarget).toBe(checkbox);
    expect(event.target.checked).toBe(true);
    expect(event.nativeEvent).toBeInstanceOf(MouseEvent);
  });

  it('does not change or call onChange when disabled', () => {
    const handleChange = vi.fn();
    render(<Checkbox label="Disabled" disabled onChange={handleChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Disabled' });

    fireEvent.click(screen.getByText('Disabled'));

    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('supports native keyboard focus and Space activation', () => {
    const handleChange = vi.fn();
    render(<Checkbox label="Keyboard" onChange={handleChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Keyboard' });

    checkbox.focus();
    expect(checkbox).toHaveFocus();

    fireEvent.keyDown(checkbox, { key: ' ', code: 'Space' });
    fireEvent.keyUp(checkbox, { key: ' ', code: 'Space' });
    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('reflects and associates its indeterminate state', () => {
    const { rerender } = render(<Checkbox label="Select all" indeterminate />);
    const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Select all' });

    expect(checkbox.indeterminate).toBe(true);
    expect(checkbox).toHaveAttribute('aria-checked', 'mixed');

    rerender(<Checkbox label="Select all" indeterminate={false} />);

    expect(checkbox.indeterminate).toBe(false);
    expect(checkbox).not.toHaveAttribute('aria-checked');
  });

  it('exposes error state and preserves size, variant, and custom classes', () => {
    const { container } = render(
      <Checkbox
        id="required"
        label="Required"
        error="This field is required"
        variant="solid"
        size="lg"
        className="custom-class"
      />
    );

    expect(screen.getByRole('checkbox', { name: 'Required' })).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    expect(screen.getByRole('checkbox', { name: 'Required' })).toHaveAccessibleDescription(
      'This field is required'
    );
    expect(screen.getByRole('alert')).toHaveAttribute('id', 'required-error');

    const checkboxGroup = container.querySelector('.checkbox-group');
    expect(checkboxGroup).toHaveClass('checkbox-group--solid');
    expect(checkboxGroup).toHaveClass('checkbox-group--lg');
    expect(checkboxGroup).toHaveClass('checkbox-group--error');
    expect(checkboxGroup).toHaveClass('custom-class');
  });
});
