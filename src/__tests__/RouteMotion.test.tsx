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

vi.mock('../app/pages', () => {
  const Page = ({ name }: { name: string }) => <div>{name}</div>;
  const routePages = {
    Home: () => <Page name="Home page" />,
    DesignTokens: () => <Page name="Design tokens" />,
    Components: () => <Page name="Components" />,
    Documentation: () => <Page name="Documentation" />,
    Changelog: () => <Page name="Changelog" />,
    Buttons: () => <Page name="Buttons" />,
    Cards: () => <Page name="Cards" />,
    Modals: () => <Page name="Modals" />,
    ExperienceDemo: () => <Page name="Experience demo" />,
    ConfirmationFlow: () => <Page name="Confirmation flow" />,
    TabsPage: () => <Page name="Tabs page" />,
    ToastPage: () => <Page name="Toast page" />,
    CommandPalettePage: () => <Page name="Command palette" />,
    DrawerPage: () => <Page name="Drawer page" />,
    InputsPage: () => <Page name="Inputs page" />,
    TogglesPage: () => <Page name="Toggles page" />,
    NavbarPage: () => <Page name="Navbar page" />,
    SidebarPage: () => <Page name="Sidebar page" />,
    LoadersPage: () => <Page name="Loaders page" />,
    MicroInteractionsPage: () => <Page name="Micro interactions" />,
    PageTransitionsPage: () => <Page name="Page transitions" />,
    BreadcrumbPage: () => <Page name="Breadcrumb page" />,
  };

  return routePages;
});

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

  it('navigates and mounts the requested route without waiting for animation completion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <MemoryRouter initialEntries={['/']}>
        <NavigationButton />
        <AnimatedRoutes />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Navigate to tabs' }));
    expect(screen.getByText('Tabs page')).toBeInTheDocument();
    expect(routeWrapper()).toHaveAttribute(
      'data-transition',
      JSON.stringify(reducedPageTransition)
    );
    expect(screen.getByText('Tabs page')).toBeVisible();
  });
});
