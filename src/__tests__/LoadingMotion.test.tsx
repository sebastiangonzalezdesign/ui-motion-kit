import { render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { compile } from 'sass';
import Hero from '../app/components/Hero/Hero';
import Card from '../components/primitives/Card/Card';
import Input from '../components/primitives/Input/Input';
import ProgressIndicator from '../components/primitives/ProgressIndicator/ProgressIndicator';
import Spinner from '../components/primitives/Spinner/Spinner';
import Toggle from '../components/primitives/Toggle/Toggle';

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
});

describe('loading and infinite reduced motion', () => {
  it('preserves Spinner rotation for normal motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<Spinner />);
    const spinner = screen.getByRole('status', { name: 'Loading' });

    expect(spinner).toHaveAttribute('data-animate', JSON.stringify({ rotate: 360 }));
    expect(spinner).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 1, repeat: Infinity, ease: 'linear' })
    );
  });

  it('stops Spinner rotation but keeps its loading status', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<Spinner size="lg" />);
    const spinner = screen.getByRole('status', { name: 'Loading' });

    expect(spinner).toHaveAttribute('data-animate', JSON.stringify({ rotate: 0 }));
    expect(spinner).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0, repeat: 0, ease: 'linear' })
    );
    expect(spinner).toHaveClass('spinner-lg');
  });

  it('stops Input loading rotation while preserving loading behavior', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<Input aria-label="Search" loading />);

    expect(screen.getByRole('textbox', { name: 'Search' })).toBeDisabled();
    const loading = screen.getByRole('status', { name: 'Loading' });
    expect(loading).toHaveAttribute('data-animate', JSON.stringify({ rotate: 0 }));
    expect(loading).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0, repeat: 0, ease: 'linear' })
    );
  });

  it('keeps Toggle loading static under reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(<Toggle aria-label="Saving" loading />);
    const spinner = container.querySelector('.toggle__spinner');

    expect(screen.getByRole('switch', { name: 'Saving' })).toHaveAttribute('aria-busy', 'true');
    expect(spinner).toHaveAttribute('data-animate', JSON.stringify({ rotate: 0 }));
    expect(spinner).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0, repeat: 0, ease: 'linear' })
    );
  });

  it('gives Card skeletons an explicit static reduced-motion rule', () => {
    const css = compile('src/components/primitives/Card/Card.scss', {
      loadPaths: ['src'],
    }).css;

    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.card__skeleton\s*\{[\s\S]*?animation:\s*none/
    );
    render(<Card loading />);
    expect(document.querySelector('.card--loading')).toBeInTheDocument();
  });

  it.each(['linear', 'circular', 'stepped'] as const)(
    'preserves %s progress value without interpolation under reduced motion',
    (type) => {
      vi.mocked(useReducedMotion).mockReturnValue(true);
      render(<ProgressIndicator value={65} type={type} showLabel />);
      const progress = screen.getByRole('progressbar', { name: 'Progress' });

      expect(progress).toHaveAttribute('aria-valuenow', '65');
      expect(progress).toHaveAttribute('aria-valuemin', '0');
      expect(progress).toHaveAttribute('aria-valuemax', '100');
      expect(screen.getByText(type === 'stepped' ? /Step 3 of 5/ : '65%')).toBeInTheDocument();

      const animatedElement = document.querySelector(
        type === 'circular'
          ? '.progress-indicator__fill-circle'
          : type === 'stepped'
            ? '.progress-indicator__step'
            : '.progress-indicator__fill'
      );
      expect(animatedElement).toHaveAttribute(
        'data-transition',
        expect.stringContaining('"duration":0')
      );
    }
  );

  it('preserves normal ProgressIndicator interpolation', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<ProgressIndicator value={40} />);

    expect(document.querySelector('.progress-indicator__fill')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0.5, ease: 'easeOut' })
    );
  });

  it('keeps Hero content visible and disables decorative motion under reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    const { container } = render(
      <Hero
        headline="Hero headline"
        description="Hero description"
        actions={<button>Hero action</button>}
        image="/hero.png"
      />
    );

    expect(screen.getByRole('heading', { name: 'Hero headline' })).toBeVisible();
    expect(screen.getByText('Hero description')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Hero action' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Hero headline' })).toHaveAttribute(
      'data-initial',
      'false'
    );

    const floating = container.querySelector('.hero__floating-preview--1');
    expect(floating).toHaveAttribute(
      'data-animate',
      JSON.stringify({ y: 0, rotate: 0 })
    );
    expect(floating).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0, repeat: 0, ease: 'easeInOut' })
    );
  });

  it('preserves normal Hero decorative animation', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    const { container } = render(
      <Hero headline="Animated hero" description="Animated description" />
    );
    const floating = container.querySelector('.hero__floating-preview--1');

    expect(floating).toHaveAttribute(
      'data-animate',
      JSON.stringify({ y: [0, -20, 0], rotate: [0, 5, 0] })
    );
    expect(floating).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 6, repeat: Infinity, ease: 'easeInOut' })
    );
  });
});
