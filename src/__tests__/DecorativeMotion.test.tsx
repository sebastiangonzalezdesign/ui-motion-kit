import { render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { MemoryRouter } from 'react-router-dom';
import { compile } from 'sass';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MotionShowcase from '../app/components/MotionShowcase/MotionShowcase';
import Home from '../app/pages/Home';
import LoadersPage from '../app/pages/examples/loaders';

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
});

describe('decorative reduced motion', () => {
  it('keeps normal utility animation declarations', () => {
    const css = compile('src/styles/utilities/_animations.scss', {
      loadPaths: ['src/styles'],
    }).css;

    expect(css).toMatch(/\.animate-pulse\s*\{[\s\S]*?animation:\s*pulse 2s/);
    expect(css).toMatch(/\.animate-spin\s*\{[\s\S]*?animation:\s*spin 1s linear infinite/);
    expect(css).toMatch(
      /\.transition-all\s*\{[\s\S]*?transition:\s*all 300ms ease-out/
    );
  });

  it('defines static reduced-motion states for public animation utilities', () => {
    const css = compile('src/styles/utilities/_animations.scss', {
      loadPaths: ['src/styles'],
    }).css;

    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.animate-pulse,[\s\S]*?\.animate-spin\s*\{[\s\S]*?animation:\s*none/
    );
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.transition-all,[\s\S]*?\.transition-transform\s*\{[\s\S]*?transition:\s*none/
    );
  });

  it('explicitly stops remaining decorative badge shimmers', () => {
    const mainCss = compile('src/styles/main.scss', {
      loadPaths: ['src'],
    }).css;
    const badgeCss = compile('src/components/ProBadge/ProBadge.scss', {
      loadPaths: ['src'],
    }).css;

    expect(mainCss).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.new-badge::before\s*\{[\s\S]*?animation:\s*none/
    );
    expect(badgeCss).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.pro-badge::before\s*\{[\s\S]*?animation:\s*none/
    );
  });

  it('renders Home content immediately without entrance or interaction travel', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Motion as a system, not an afterthought' })
    ).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Motion Tokens in Action' })
    ).toBeVisible();
    expect(screen.getByText('Explore the source')).toBeVisible();
    expect(screen.queryByText(/Experience System|Q4 2025|Q1 2026|Join Pro Waitlist/i)).not.toBeInTheDocument();

    expect(container.querySelector('.motion-philosophy')).toHaveAttribute(
      'data-initial',
      'false'
    );
    expect(container.querySelector('.features-header')).toHaveAttribute(
      'data-initial',
      'false'
    );
    expect(container.querySelector('.motion-demo-chip')).not.toHaveAttribute(
      'data-while-hover'
    );
  });

  it('preserves normal Home entrance and hover behavior', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    const { container } = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(container.querySelector('.motion-philosophy')).toHaveAttribute(
      'data-initial',
      JSON.stringify({ opacity: 0, y: 30 })
    );
    expect(container.querySelector('.motion-demo-chip')).toHaveAttribute(
      'data-while-hover',
      JSON.stringify({ scale: 1.1 })
    );
  });

  it('keeps MotionShowcase visible and its demos functional without travel', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(
      <MemoryRouter>
        <MotionShowcase />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Motion Tokens in Action' })).toBeVisible();
    expect(screen.getByText('Hover to test 150ms')).toBeVisible();
    expect(container.querySelector('.motion-showcase')).toHaveAttribute(
      'data-initial',
      'false'
    );
    expect(container.querySelector('.duration-demo')).not.toHaveAttribute(
      'data-while-hover'
    );
    expect(container.querySelector('.easing-demo')).not.toHaveAttribute(
      'data-while-hover'
    );
  });

  it('preserves normal MotionShowcase entrances and demonstrations', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    const { container } = render(
      <MemoryRouter>
        <MotionShowcase />
      </MemoryRouter>
    );

    expect(container.querySelector('.motion-showcase')).toHaveAttribute(
      'data-initial',
      JSON.stringify({ opacity: 0, y: 30 })
    );
    expect(container.querySelector('.duration-demo')).toHaveAttribute(
      'data-while-hover',
      JSON.stringify({ scale: 1.05 })
    );
    expect(container.querySelector('.easing-demo')).toHaveAttribute(
      'data-while-hover',
      JSON.stringify({ x: 40 })
    );
  });

  it('keeps loader documentation content visible under reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(
      <MemoryRouter>
        <LoadersPage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Loading States' })).toBeVisible();
    expect(container.querySelector('.loading-states-page')).toHaveAttribute(
      'data-initial',
      'false'
    );
  });
});
