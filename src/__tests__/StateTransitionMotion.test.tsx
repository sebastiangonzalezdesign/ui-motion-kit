import { fireEvent, render, screen } from '@testing-library/react';
import { compile } from 'sass';
import { useReducedMotion } from 'framer-motion';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ToastContext, ToastProvider } from '../components/feedback';
import { CommandPalette, Drawer } from '../components/navigation';
import {
  TabContent,
  TabList,
  Tabs,
  TabTrigger,
} from '../components/navigation/Tabs';
import Input from '../components/primitives/Input/Input';
import Select from '../components/primitives/Select/Select';

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
});

function ToastTrigger() {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error('Missing ToastProvider');

  return (
    <button onClick={() => context.success('Saved', { duration: 0, title: 'Success' })}>
      Show toast
    </button>
  );
}

function TabsExample() {
  return (
    <Tabs defaultValue="overview" variant="pills">
      <TabList aria-label="Example tabs">
        <TabTrigger value="overview">Overview</TabTrigger>
        <TabTrigger value="details">Details</TabTrigger>
      </TabList>
      <TabContent value="overview">Overview content</TabContent>
      <TabContent value="details">Details content</TabContent>
    </Tabs>
  );
}

describe('overlay and state-transition reduced motion', () => {
  it('removes Toast travel and preserves announcement and dismissal', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show toast' }));
    const alert = screen.getByRole('status');

    expect(alert).toHaveAttribute('data-initial', 'false');
    expect(alert).toHaveAttribute('data-layout', 'false');
    expect(alert).toHaveAttribute(
      'data-exit',
      JSON.stringify({ opacity: 0, y: 0, scale: 1, transition: { duration: 0 } })
    );
    expect(alert).toHaveTextContent('Saved');

    const dismiss = screen.getByRole('button', { name: 'Dismiss notification' });
    fireEvent.click(dismiss);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('disables Toast progress CSS under reduced motion', () => {
    const css = compile('src/components/feedback/Toast/Toast.scss', {
      loadPaths: ['src'],
    }).css;

    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.toast__progress\s*\{[\s\S]*?animation:\s*none/
    );
  });

  it('preserves Toast normal entrance values', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show toast' }));
    const alert = screen.getByRole('status');
    expect(alert).toHaveAttribute('data-layout', 'true');
    expect(alert).toHaveAttribute(
      'data-initial',
      JSON.stringify({ opacity: 0, y: -50, scale: 0.3 })
    );
  });

  it('keeps tab selection and panel content immediate under reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<TabsExample />);

    const details = screen.getByRole('tab', { name: 'Details' });
    fireEvent.click(details);

    expect(details).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Details content');
    expect(screen.getByRole('tabpanel')).toHaveAttribute('data-initial', 'false');
    expect(screen.getByRole('tabpanel')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0, ease: 'easeInOut' })
    );
    expect(document.querySelector('.tab-indicator')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );
  });

  it('preserves normal Tabs spring behavior', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<TabsExample />);

    expect(document.querySelector('.tab-indicator')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ type: 'spring', stiffness: 500, damping: 30 })
    );
  });

  it('keeps Select error state visible without entrance travel', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <Select
        label="Plan"
        error="Choose a plan"
        options={[{ value: 'pro', label: 'Pro' }]}
      />
    );

    const select = screen.getByRole('combobox', { name: 'Plan' });
    const message = screen.getByRole('alert').closest('.select__message');
    expect(select).toHaveAttribute('aria-invalid', 'true');
    expect(select).toHaveAccessibleDescription('Choose a plan');
    expect(message).toHaveAttribute('data-initial', 'false');
    expect(message).toHaveAttribute('data-transition', JSON.stringify({ duration: 0 }));
  });

  it('keeps Input validation state visible without entrance travel', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<Input aria-label="Email" label="Email" error="Email is required" />);

    const input = screen.getByRole('textbox', { name: 'Email' });
    const message = screen.getByText('Email is required').closest('.input__message');
    expect(input).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeVisible();
    expect(message).toHaveAttribute('data-initial', 'false');
    expect(message).toHaveAttribute('data-transition', JSON.stringify({ duration: 0 }));
  });

  it('regression-checks Drawer and Command Palette reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { rerender } = render(
      <Drawer isOpen onClose={vi.fn()} title="Drawer">
        <button>Drawer action</button>
      </Drawer>
    );
    expect(screen.getByRole('dialog', { name: 'Drawer' })).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );

    rerender(
      <CommandPalette
        defaultOpen
        onClose={vi.fn()}
        commands={[{ id: 'one', title: 'One', category: 'Test', action: vi.fn() }]}
      />
    );
    expect(document.querySelector('.command-palette-backdrop')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );
    expect(screen.getByRole('dialog', { name: 'Command palette' })).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );
  });
});
