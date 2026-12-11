import { act, fireEvent, render, screen } from '@testing-library/react';
import { HeartIcon } from '@heroicons/react/24/outline';
import { useReducedMotion } from 'framer-motion';
import { compile } from 'sass';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ThemeToggle from '../app/components/ThemeToggle/ThemeToggle';
import Checkbox from '../components/primitives/Checkbox/Checkbox';
import CopyButton from '../components/primitives/CopyButton/CopyButton';
import IconButton from '../components/primitives/IconButton/IconButton';
import { Button } from '../components/primitives';

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  vi.useRealTimers();
});

describe('interaction reduced motion', () => {
  it('removes Button scale and icon rotation while preserving focus and activation', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const onClick = vi.fn();
    const { container } = render(
      <Button icon={<span>Icon</span>} onClick={onClick}>
        Save
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Icon Save' });

    button.focus();
    expect(button).toHaveFocus();
    expect(button).not.toHaveAttribute('data-while-hover');
    expect(button).not.toHaveAttribute('data-while-tap');
    expect(button).toHaveAttribute('data-transition', JSON.stringify({ duration: 0 }));
    expect(container.querySelector('.button__icon')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('preserves normal Button hover, press, and icon feedback', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    const { container } = render(<Button icon={<span>Icon</span>}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Icon Save' });

    expect(button).toHaveAttribute('data-while-hover', JSON.stringify({ scale: 1.05 }));
    expect(button).toHaveAttribute('data-while-tap', JSON.stringify({ scale: 0.95 }));
    expect(button).toHaveAttribute('data-transition', JSON.stringify({ duration: 0.2 }));
    expect(container.querySelector('.button__icon')).toHaveAttribute(
      'data-while-tap',
      JSON.stringify({ scale: 1.2, rotate: 10 })
    );
  });

  it('keeps Checkbox state, focus, and error feedback immediate under reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const onChange = vi.fn();
    const { container } = render(
      <Checkbox label="Accept" error="Required" onChange={onChange} />
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });

    checkbox.focus();
    expect(checkbox).toHaveFocus();
    expect(container.querySelector('.checkbox__box')).toHaveAttribute(
      'data-while-tap',
      '{}'
    );
    expect(screen.getByRole('alert')).toHaveAttribute('data-initial', 'false');
    expect(screen.getByRole('alert')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );

    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('preserves normal Checkbox check feedback', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    const { container } = render(<Checkbox label="Accept" defaultChecked />);

    expect(container.querySelector('.checkbox__box')).toHaveAttribute(
      'data-while-tap',
      JSON.stringify({ scale: 0.95 })
    );
    expect(container.querySelector('.checkbox__icon')).toHaveAttribute(
      'data-initial',
      JSON.stringify({ opacity: 0, scale: 0.5 })
    );
  });

  it('removes IconButton scale while preserving keyboard focus and click', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const onClick = vi.fn();
    render(<IconButton icon={HeartIcon} aria-label="Favorite" onClick={onClick} />);
    const button = screen.getByRole('button', { name: 'Favorite' });

    button.focus();
    fireEvent.keyDown(button, { key: 'Enter' });
    fireEvent.click(button);

    expect(button).toHaveFocus();
    expect(button).not.toHaveAttribute('data-while-hover');
    expect(button).not.toHaveAttribute('data-while-tap');
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('preserves normal IconButton interaction values', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<IconButton icon={HeartIcon} aria-label="Favorite" />);
    const button = screen.getByRole('button', { name: 'Favorite' });

    expect(button).toHaveAttribute('data-while-hover', JSON.stringify({ scale: 1.05 }));
    expect(button).toHaveAttribute('data-while-tap', JSON.stringify({ scale: 0.95 }));
  });

  it('keeps ThemeToggle accessible and switches themes without icon rotation', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<ThemeToggle />);
    const button = screen.getByRole('button', { name: 'Switch to light theme' });

    button.focus();
    fireEvent.click(button);

    expect(button).toHaveFocus();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(button).toHaveAccessibleName('Switch to dark theme');
    expect(button).not.toHaveAttribute('data-while-hover');
    expect(button.querySelector('.theme-icon')?.parentElement).toHaveAttribute(
      'data-initial',
      'false'
    );
  });

  it('preserves normal ThemeToggle interaction and icon entrance', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<ThemeToggle />);
    const button = screen.getByRole('button', { name: 'Switch to light theme' });

    expect(button).toHaveAttribute('data-while-hover', JSON.stringify({ scale: 1.1 }));
    expect(button).toHaveAttribute('data-while-tap', JSON.stringify({ scale: 0.9 }));
    expect(button.querySelector('.theme-icon')?.parentElement).toHaveAttribute(
      'data-initial',
      JSON.stringify({ rotate: -90, opacity: 0 })
    );
  });

  it('copies text and preserves immediate confirmation feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    vi.useFakeTimers();
    render(<CopyButton text="copy me" />);
    const button = screen.getByRole('button', { name: 'Copy to clipboard' });

    button.focus();
    await act(async () => {
      fireEvent.click(button);
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith('copy me');
    expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument();
    expect(screen.getByText('Copied!')).toBeVisible();

    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole('button', { name: 'Copy to clipboard' })).toBeInTheDocument();
  });

  it('defines static CopyButton feedback under reduced motion', () => {
    const css = compile('src/components/primitives/CopyButton/CopyButton.scss', {
      loadPaths: ['src'],
    }).css;

    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.copy-button:active\s*\{[\s\S]*?transform:\s*none/
    );
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.copy-button \.copy-icon--success\s*\{[\s\S]*?animation:\s*none/
    );
  });
});
