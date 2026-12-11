import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import Select from '../components/primitives/Select/Select';

const options = [
  { value: 'basic', label: 'Basic' },
  { value: 'pro', label: 'Pro' },
];

describe('Select', () => {
  it('renders a native select with its options', () => {
    render(<Select options={options} label="Plan" />);

    const select = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Plan' });
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue('');
    expect(screen.getByRole('option', { name: 'Basic' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Pro' })).toBeInTheDocument();
  });

  it('associates its label with the select', () => {
    render(<Select id="plan" options={options} label="Plan" />);

    expect(screen.getByRole('combobox', { name: 'Plan' })).toHaveAttribute('id', 'plan');
    expect(screen.getByText('Plan')).toHaveAttribute('for', 'plan');
  });

  it('preserves controlled value until the parent updates it', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Select options={options} label="Plan" value="basic" onChange={onChange} />
    );
    const select = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Plan' });

    fireEvent.change(select, { target: { value: 'pro' } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(select).toHaveValue('basic');

    rerender(<Select options={options} label="Plan" value="pro" onChange={onChange} />);

    expect(select).toHaveValue('pro');
  });

  it('updates presentation for parent-driven controlled values', () => {
    const { rerender } = render(
      <Select options={options} label="Plan" labelVariant="floating" value="" />
    );
    const label = screen.getByText('Plan');

    expect(label).not.toHaveClass('select__label--focused');

    rerender(
      <Select options={options} label="Plan" labelVariant="floating" value="pro" />
    );

    expect(label).toHaveClass('select__label--focused');
    expect(screen.queryByRole('option', { name: 'Select an option...' })).not.toBeInTheDocument();
  });

  it('supports uncontrolled defaultValue', () => {
    render(<Select options={options} label="Plan" defaultValue="pro" />);

    expect(screen.getByRole('combobox', { name: 'Plan' })).toHaveValue('pro');
  });

  it('passes a real select change event to onChange', () => {
    const receivedEvent = vi.fn();
    let eventCurrentTarget: EventTarget | null = null;
    render(
      <Select
        options={options}
        label="Plan"
        onChange={(event) => {
          eventCurrentTarget = event.currentTarget;
          receivedEvent(event);
        }}
      />
    );
    const select = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Plan' });

    fireEvent.change(select, { target: { value: 'pro' } });

    expect(receivedEvent).toHaveBeenCalledTimes(1);
    const event = receivedEvent.mock.calls[0][0];
    expect(event.target).toBe(select);
    expect(eventCurrentTarget).toBe(select);
    expect(event.target.value).toBe('pro');
    expect(select).toHaveValue('pro');
  });

  it('floats the label for focus and populated uncontrolled values', () => {
    const { container } = render(
      <Select options={options} label="Plan" labelVariant="floating" defaultValue="" />
    );
    const select = screen.getByRole('combobox', { name: 'Plan' });
    const label = screen.getByText('Plan');

    expect(label).not.toHaveClass('select__label--focused');
    fireEvent.focus(select);
    expect(label).toHaveClass('select__label--focused');

    fireEvent.blur(select);
    expect(label).not.toHaveClass('select__label--focused');

    fireEvent.change(select, { target: { value: 'basic' } });
    expect(label).toHaveClass('select__label--focused');
    expect(container.querySelector('.select__label--focused')).toBe(label);
  });

  it('preserves disabled and required native behavior', () => {
    const { rerender } = render(
      <Select options={options} label="Disabled plan" disabled onChange={vi.fn()} />
    );
    const disabledSelect = screen.getByRole('combobox', { name: 'Disabled plan' });

    expect(disabledSelect).toBeDisabled();

    rerender(<Select options={options} label="Required plan" required />);

    expect(screen.getByRole('combobox', { name: 'Required plan' })).toBeRequired();
  });

  it('associates error and helper text with validation state', () => {
    const { rerender } = render(
      <Select id="plan" options={options} label="Plan" hint="Choose one plan" />
    );
    let select = screen.getByRole('combobox', { name: 'Plan' });

    expect(select).toHaveAccessibleDescription('Choose one plan');

    rerender(
      <Select id="plan" options={options} label="Plan" error="A plan is required" />
    );
    select = screen.getByRole('combobox', { name: 'Plan' });

    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(select).toHaveAccessibleDescription('A plan is required');
    expect(screen.getByRole('alert')).toHaveTextContent('A plan is required');
  });

  it('supports native keyboard focus and forwards keyboard events', () => {
    const onKeyDown = vi.fn();
    render(<Select options={options} label="Keyboard plan" onKeyDown={onKeyDown} />);
    const select = screen.getByRole('combobox', { name: 'Keyboard plan' });

    act(() => select.focus());
    expect(select).toHaveFocus();
    fireEvent.keyDown(select, { key: 'ArrowDown' });

    expect(onKeyDown).toHaveBeenCalledTimes(1);
  });

  it('forwards its ref to the native select', () => {
    const ref = createRef<HTMLSelectElement>();
    render(<Select ref={ref} options={options} label="Ref plan" />);

    expect(ref.current).toBe(screen.getByRole('combobox', { name: 'Ref plan' }));
  });

  it('preserves variants and sizes', () => {
    const { container } = render(
      <Select
        options={options}
        label="Visual plan"
        variant="outlined"
        labelVariant="floating"
        size="lg"
        className="custom-select"
      />
    );

    expect(container.querySelector('.select-group')).toHaveClass(
      'select-group--outlined',
      'select-group--floating',
      'select-group--lg',
      'custom-select'
    );
  });
});
