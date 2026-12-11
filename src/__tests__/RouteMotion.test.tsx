import { fireEvent, render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnimatedRoutes } from '../App';
import {
  pageTransition,
  pageVariants,
  reducedPageTransition,
  reducedPageVariants,
} from '../utils/motion';

vi.mock('../app/components', () => ({
  Navbar: () => <nav>Navbar</nav>,
  Footer: () => <footer>Footer</footer>,
}));

const page = vi.hoisted(() => (name: string) => ({ default: () => <div>{name}</div> }));

vi.mock('../app/pages/Home', () => page('Home page'));
vi.mock('../app/pages/docs/design-tokens', () => page('Design tokens'));
vi.mock('../app/pages/docs/components', () => page('Components'));
vi.mock('../app/pages/docs/documentation', () => page('Documentation'));
vi.mock('../app/pages/docs/changelog', () => page('Changelog'));
vi.mock('../app/pages/examples/Buttons', () => page('Buttons'));
vi.mock('../app/pages/examples/Cards', () => page('Cards'));
vi.mock('../app/pages/examples/Modals', () => page('Modals'));
vi.mock('../app/pages/examples/ExperienceDemo', () => page('Experience demo'));
vi.mock('../app/pages/examples/ConfirmationFlow', () => page('Confirmation flow'));
vi.mock('../app/pages/examples/tabs', () => page('Tabs page'));
vi.mock('../app/pages/examples/toast', () => page('Toast page'));
vi.mock('../app/pages/examples/command-palette', () => page('Command palette'));
vi.mock('../app/pages/examples/drawer', () => page('Drawer page'));
vi.mock('../app/pages/examples/inputs', () => page('Inputs page'));
vi.mock('../app/pages/examples/toggles', () => page('Toggles page'));
vi.mock('../app/pages/examples/navbar', () => page('Navbar page'));
vi.mock('../app/pages/examples/sidebar', () => page('Sidebar page'));
vi.mock('../app/pages/examples/loaders', () => page('Loaders page'));
vi.mock('../app/pages/examples/micro-interactions', () => page('Micro interactions'));
vi.mock('../app/pages/examples/page-transitions', () => page('Page transitions'));
vi.mock('../app/pages/examples/breadcrumb', () => page('Breadcrumb page'));

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
});

function renderRoutes(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AnimatedRoutes />
    </MemoryRouter>
  );
}

function routeWrapper() {
  return screen.getByText(/page|components|documentation|changelog|flow|demo/i).parentElement;
}

function NavigationButton() {
  const navigate = useNavigate();
  return <button onClick={() => navigate('/examples/tabs')}>Navigate to tabs</button>;
}

describe('route motion policy', () => {
  it('preserves the existing normal route animation', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    renderRoutes();

    const wrapper = routeWrapper();
    expect(pageVariants.initial).toEqual({ opacity: 0, x: -100 });
    expect(pageVariants.in).toEqual({ opacity: 1, x: 0 });
    expect(pageVariants.out).toEqual({ opacity: 0, x: 100 });
    expect(pageTransition).toMatchObject({
      type: 'tween',
      duration: 0.5,
    });
    expect(wrapper).toHaveAttribute('data-initial', 'initial');
    expect(wrapper).toHaveAttribute(
      'data-variants',
      JSON.stringify(pageVariants)
    );
    expect(wrapper).toHaveAttribute(
      'data-transition',
      JSON.stringify(pageTransition)
    );
  });

  it('removes travel and keeps reduced-motion route content visible immediately', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    renderRoutes();

    const wrapper = routeWrapper();
    expect(reducedPageVariants.initial).toEqual({ opacity: 1, x: 0 });
    expect(reducedPageVariants.in).toEqual({ opacity: 1, x: 0 });
    expect(reducedPageVariants.out).toEqual({ opacity: 1, x: 0 });
    expect(wrapper).toHaveAttribute('data-initial', 'false');
    expect(wrapper).toHaveAttribute(
      'data-variants',
      JSON.stringify(reducedPageVariants)
    );
    expect(wrapper).toHaveAttribute(
      'data-transition',
      JSON.stringify(reducedPageTransition)
    );
    expect(reducedPageTransition.duration).toBe(0);
    expect(screen.getByText('Home page')).toBeVisible();
  });

  it('responds to runtime preference changes without remounting the route', () => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
    const { rerender } = renderRoutes();
    const originalContent = screen.getByText('Home page');

    vi.mocked(useReducedMotion).mockReturnValue(true);
    rerender(
      <MemoryRouter initialEntries={['/']}>
        <AnimatedRoutes />
      </MemoryRouter>
    );

    expect(routeWrapper()).toHaveAttribute('data-initial', 'false');
    expect(screen.getByText('Home page')).toBe(originalContent);
  });

  it('navigates and mounts the requested route without waiting for animation completion', async () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <MemoryRouter initialEntries={['/']}>
        <NavigationButton />
        <AnimatedRoutes />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Navigate to tabs' }));
    expect(await screen.findByText('Tabs page')).toBeInTheDocument();
    expect(routeWrapper()).toHaveAttribute(
      'data-transition',
      JSON.stringify(reducedPageTransition)
    );
    expect(screen.getByText('Tabs page')).toBeVisible();
  });
});
