import { fireEvent, render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CommandPalette,
  useCommandPalette,
} from '../components/navigation/CommandPalette';
import type { Command } from '../components/navigation/CommandPalette';

const commands: Command[] = [
  {
    id: 'home',
    title: 'Go home',
    description: 'Navigate to the homepage',
    category: 'Navigation',
    action: vi.fn(),
    keywords: ['start'],
  },
  {
    id: 'settings',
    title: 'Open settings',
    description: 'Configure the application',
    category: 'Application',
    action: vi.fn(),
  },
  {
    id: 'disabled',
    title: 'Disabled command',
    description: 'Unavailable action',
    category: 'Application',
    action: vi.fn(),
    disabled: true,
  },
];

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
  commands.forEach((command) => vi.mocked(command.action).mockClear());
});

function ControlledPalette() {
  const palette = useCommandPalette(commands);

  return (
    <CommandPalette
      isOpen={palette.isOpen}
      onOpen={palette.open}
      onClose={palette.close}
      commands={commands}
    />
  );
}

describe('CommandPalette', () => {
  it('does not render by default', () => {
    render(<CommandPalette onClose={vi.fn()} commands={commands} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('supports controlled parent updates', () => {
    const { rerender } = render(
      <CommandPalette isOpen={false} onClose={vi.fn()} commands={commands} />
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    rerender(<CommandPalette isOpen onClose={vi.fn()} commands={commands} />);
    expect(screen.getByRole('dialog', { name: 'Command palette' })).toBeInTheDocument();
  });

  it('supports uncontrolled defaultOpen and close behavior', () => {
    const onClose = vi.fn();
    render(
      <CommandPalette defaultOpen onClose={onClose} commands={commands} />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Close command palette' }));

    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('requests controlled opening from Cmd+K and Ctrl+P shortcuts', () => {
    const onOpen = vi.fn();
    render(
      <CommandPalette
        isOpen={false}
        onOpen={onOpen}
        onClose={vi.fn()}
        commands={commands}
      />
    );

    fireEvent.keyDown(document, { key: 'k', metaKey: true });
    fireEvent.keyDown(document, { key: 'p', ctrlKey: true });

    expect(onOpen).toHaveBeenCalledTimes(2);
  });

  it('opens uncontrolled mode from a global shortcut', () => {
    render(<CommandPalette onClose={vi.fn()} commands={commands} />);

    fireEvent.keyDown(document, { key: 'k', ctrlKey: true });

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('opens a controlled hook-backed palette through the onOpen request', () => {
    render(<ControlledPalette />);

    fireEvent.keyDown(document, { key: 'k', metaKey: true });

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('dismisses on Escape and backdrop while preserving callback behavior', () => {
    const onClose = vi.fn();
    render(<CommandPalette defaultOpen onClose={onClose} commands={commands} />);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    render(<CommandPalette defaultOpen onClose={onClose} commands={commands} />);
    fireEvent.click(document.querySelector('.command-palette-backdrop')!);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('filters search results', () => {
    render(<CommandPalette defaultOpen onClose={vi.fn()} commands={commands} />);
    const input = screen.getByRole('combobox');

    fireEvent.change(input, { target: { value: 'settings' } });

    expect(screen.getByRole('option', { name: /Open settings/ })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: /Go home/ })).not.toBeInTheDocument();
  });

  it('navigates enabled options with arrow keys and exposes active state', () => {
    render(<CommandPalette defaultOpen onClose={vi.fn()} commands={commands} />);
    const input = screen.getByRole('combobox');
    const home = screen.getByRole('option', { name: /Go home/ });
    const settings = screen.getByRole('option', { name: /Open settings/ });
    const disabled = screen.getByRole('option', { name: /Disabled command/ });

    expect(input).toHaveAttribute('aria-activedescendant', home.id);
    expect(home).toHaveAttribute('aria-selected', 'true');
    expect(disabled).toHaveAttribute('aria-disabled', 'true');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(settings).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', settings.id);

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(home).toHaveAttribute('aria-selected', 'true');
  });

  it('executes the selected command on Enter and closes', () => {
    const onClose = vi.fn();
    render(
      <CommandPalette defaultOpen onClose={onClose} commands={commands} />
    );
    const input = screen.getByRole('combobox');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(commands[1].action).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('does not execute disabled options', () => {
    const onClose = vi.fn();
    render(
      <CommandPalette defaultOpen onClose={onClose} commands={[commands[2]]} />
    );
    const input = screen.getByRole('combobox');

    expect(input).not.toHaveAttribute('aria-activedescendant');
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(commands[2].action).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('provides dialog and combobox/listbox semantics', () => {
    render(
      <>
        <p id="palette-description">Choose a quick action</p>
        <CommandPalette
          defaultOpen
          onClose={vi.fn()}
          commands={commands}
          aria-label="Quick actions"
          aria-describedby="palette-description"
        />
      </>
    );
    const dialog = screen.getByRole('dialog', { name: 'Quick actions' });
    const input = screen.getByRole('combobox');
    const listbox = screen.getByRole('listbox');

    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription('Choose a quick action');
    expect(input).toHaveAttribute('aria-controls', listbox.id);
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('focuses and restores focus around the palette', () => {
    const opener = document.createElement('button');
    opener.textContent = 'Opener';
    document.body.appendChild(opener);
    opener.focus();

    const { unmount } = render(
      <CommandPalette defaultOpen onClose={vi.fn()} commands={commands} />
    );
    expect(screen.getByRole('combobox')).toHaveFocus();

    unmount();
    expect(opener).toHaveFocus();
    opener.remove();
  });

  it('contains Tab and Shift+Tab focus inside the dialog', () => {
    render(<CommandPalette defaultOpen onClose={vi.fn()} commands={commands} />);
    const input = screen.getByRole('combobox');
    const listbox = screen.getByRole('listbox');

    expect(input).toHaveFocus();
    fireEvent.keyDown(input, { key: 'Tab', shiftKey: true });
    expect(listbox).toHaveFocus();

    fireEvent.keyDown(listbox, { key: 'Tab' });
    expect(input).toHaveFocus();
  });

  it('cleans up its global listener on unmount', () => {
    const addSpy = vi.spyOn(document, 'addEventListener');
    const removeSpy = vi.spyOn(document, 'removeEventListener');
    const { unmount } = render(
      <CommandPalette onClose={vi.fn()} commands={commands} />
    );

    const registeredListener = addSpy.mock.calls.find(([event]) => event === 'keydown')?.[1];
    unmount();

    expect(removeSpy).toHaveBeenCalledWith('keydown', registeredListener);
    addSpy.mockRestore();
    removeSpy.mockRestore();
  });

  it('preserves custom classes and reduced-motion transitions', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(
      <CommandPalette
        defaultOpen
        onClose={vi.fn()}
        commands={commands}
        className="custom-palette"
      />
    );

    expect(document.querySelector('.command-palette-backdrop')).toHaveClass('custom-palette');
    expect(screen.getByRole('dialog')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );
    expect(container).toBeEmptyDOMElement();
  });
});
