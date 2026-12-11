import { fireEvent, render } from '@testing-library/react';
import { compile } from 'sass';
import { afterEach, describe, expect, it } from 'vitest';
import ThemeToggle from '../app/components/ThemeToggle/ThemeToggle';

const compiledCss = compile('src/styles/main.scss', {
  loadPaths: ['src'],
  style: 'expanded',
}).css;

function declarationsFor(selector: ':root' | '[data-theme=dark]') {
  const blocks = [
    ...compiledCss.matchAll(
      selector === ':root'
        ? /:root\s*\{([^}]*)\}/g
        : /\[data-theme=dark\]\s*\{([^}]*)\}/g
    ),
  ];
  const declarations = new Map<string, string[]>();

  blocks.forEach((block) => {
    for (const declaration of block[1].matchAll(/(--[A-Za-z0-9_-]+)\s*:\s*([^;]+);/g)) {
      const values = declarations.get(declaration[1]) ?? [];
      values.push(declaration[2].trim());
      declarations.set(declaration[1], values);
    }
  });

  return declarations;
}

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
  localStorage.clear();
});

describe('semantic theme tokens', () => {
  it('emits canonical light and dark values once from the theme map', () => {
    const light = declarationsFor(':root');
    const dark = declarationsFor('[data-theme=dark]');

    expect(light.get('--background-primary')).toEqual(['#f9fafb']);
    expect(light.get('--surface-base')).toEqual(['#f9fafb']);
    expect(light.get('--surface-raised')).toEqual(['#f9fafb']);
    expect(light.get('--text-secondary')).toEqual(['#374151']);
    expect(light.get('--border-primary')).toEqual(['#2563eb']);
    expect(light.get('--shadow-card')).toHaveLength(1);
    expect(light.get('--focus-ring')).toHaveLength(1);

    expect(dark.get('--background-primary')).toEqual(['#111827']);
    expect(dark.get('--surface-base')).toEqual(['#111827']);
    expect(dark.get('--surface-raised')).toEqual(['#1f2937']);
    expect(dark.get('--text-secondary')).toEqual(['#d1d5db']);
    expect(dark.get('--border-primary')).toEqual(['#3b82f6']);
    expect(dark.get('--shadow-card')).toHaveLength(1);
    expect(dark.get('--focus-ring')).toHaveLength(1);
    expect(dark.get('--background-primary-rgb')).toEqual(['17 24 39']);
  });

  it('emits compatibility aliases that reference semantic tokens', () => {
    const light = declarationsFor(':root');

    expect(light.get('--primary')).toEqual(['var(--accent-primary)']);
    expect(light.get('--color-text-secondary')).toEqual(['var(--text-secondary)']);
    expect(light.get('--surface-primary')).toEqual(['var(--surface-base)']);
    expect(light.get('--surface-secondary')).toEqual(['var(--background-secondary)']);
    expect(light.get('--error')).toEqual(['var(--feedback-error)']);
    expect(light.get('--success')).toEqual(['var(--feedback-success)']);
    expect(light.get('--font-family-ui')).toEqual(['var(--font-family-base)']);
    expect(light.get('--line-height-md')).toEqual(['var(--line-height-normal)']);
    expect(light.get('--text-xs')).toEqual(['var(--font-size-xs)']);
  });

  it('keeps the existing ThemeToggle switching behavior', () => {
    const { container } = render(<ThemeToggle />);
    const button = container.querySelector('button');

    expect(button).not.toBeNull();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    fireEvent.click(button!);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
