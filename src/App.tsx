import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouteMotion } from './utils/motion';
import { ExperienceProvider, type ExperienceSystemConfig } from './utils/experience-context';
import { Navbar, Footer } from './app/components';
import { ScrollToTop } from './components/layout';
import Home from './app/pages/Home';

const DesignTokens = lazy(() => import('./app/pages/docs/design-tokens'));
const Components = lazy(() => import('./app/pages/docs/components'));
const Documentation = lazy(() => import('./app/pages/docs/documentation'));
const Changelog = lazy(() => import('./app/pages/docs/changelog'));
const Buttons = lazy(() => import('./app/pages/examples/Buttons'));
const Cards = lazy(() => import('./app/pages/examples/Cards'));
const Modals = lazy(() => import('./app/pages/examples/Modals'));
const ExperienceDemo = lazy(() => import('./app/pages/examples/ExperienceDemo'));
const ConfirmationFlow = lazy(() => import('./app/pages/examples/ConfirmationFlow'));
const TabsPage = lazy(() => import('./app/pages/examples/tabs'));
const ToastPage = lazy(() => import('./app/pages/examples/toast'));
const CommandPalettePage = lazy(() => import('./app/pages/examples/command-palette'));
const DrawerPage = lazy(() => import('./app/pages/examples/drawer'));
const InputsPage = lazy(() => import('./app/pages/examples/inputs'));
const TogglesPage = lazy(() => import('./app/pages/examples/toggles'));
const NavbarPage = lazy(() => import('./app/pages/examples/navbar'));
const SidebarPage = lazy(() => import('./app/pages/examples/sidebar'));
const LoadersPage = lazy(() => import('./app/pages/examples/loaders'));
const MicroInteractionsPage = lazy(() => import('./app/pages/examples/micro-interactions'));
const PageTransitionsPage = lazy(() => import('./app/pages/examples/page-transitions'));
const BreadcrumbPage = lazy(() => import('./app/pages/examples/breadcrumb'));

const AnimatedRoute = ({ children }: { children: ReactNode }) => {
  const routeMotion = useRouteMotion();

  return (
    <motion.div
      initial={routeMotion.initial}
      animate="in"
      exit="out"
      variants={routeMotion.variants}
      transition={routeMotion.transition}
    >
      {children}
    </motion.div>
  );
};

export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense
        key={location.pathname}
        fallback={
          <div className="route-loading" role="status">
            Loading page
          </div>
        }
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<AnimatedRoute><Home /></AnimatedRoute>} />
          <Route
            path="/docs/design-tokens"
            element={<AnimatedRoute><DesignTokens /></AnimatedRoute>}
          />
          <Route
            path="/docs/components"
            element={<AnimatedRoute><Components /></AnimatedRoute>}
          />
          <Route path="/docs" element={<AnimatedRoute><Documentation /></AnimatedRoute>} />
          <Route path="/docs/changelog" element={<AnimatedRoute><Changelog /></AnimatedRoute>} />
          <Route path="/examples/buttons" element={<AnimatedRoute><Buttons /></AnimatedRoute>} />
          <Route
            path="/examples/experience-demo"
            element={<AnimatedRoute><ExperienceDemo /></AnimatedRoute>}
          />
          <Route
            path="/examples/confirmation-flow"
            element={<AnimatedRoute><ConfirmationFlow /></AnimatedRoute>}
          />
          <Route path="/examples/cards" element={<AnimatedRoute><Cards /></AnimatedRoute>} />
          <Route path="/examples/modals" element={<AnimatedRoute><Modals /></AnimatedRoute>} />
          <Route path="/examples/tabs" element={<AnimatedRoute><TabsPage /></AnimatedRoute>} />
          <Route path="/examples/toast" element={<AnimatedRoute><ToastPage /></AnimatedRoute>} />
          <Route
            path="/examples/command-palette"
            element={<AnimatedRoute><CommandPalettePage /></AnimatedRoute>}
          />
          <Route
            path="/examples/drawer"
            element={<AnimatedRoute><DrawerPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/inputs"
            element={<AnimatedRoute><InputsPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/toggles"
            element={<AnimatedRoute><TogglesPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/navbar"
            element={<AnimatedRoute><NavbarPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/sidebar"
            element={<AnimatedRoute><SidebarPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/loaders"
            element={<AnimatedRoute><LoadersPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/micro-interactions"
            element={<AnimatedRoute><MicroInteractionsPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/page-transitions"
            element={<AnimatedRoute><PageTransitionsPage /></AnimatedRoute>}
          />
          <Route
            path="/examples/breadcrumb"
            element={<AnimatedRoute><BreadcrumbPage /></AnimatedRoute>}
          />
          <Route path="/buttons" element={<AnimatedRoute><Buttons /></AnimatedRoute>} />
          <Route path="/cards" element={<AnimatedRoute><Cards /></AnimatedRoute>} />
          <Route path="/modals" element={<AnimatedRoute><Modals /></AnimatedRoute>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

const experienceConfig: ExperienceSystemConfig = {
  adaptationRules: [
    {
      condition: (context) => context.device === 'mobile',
      adaptations: [
        {
          componentType: 'button',
          adaptations: {
            layout: 'spacious',
            motion: 'standard',
          },
        },
      ],
    },
  ],
  enableUsageTracking: true,
  enableAutomaticAdaptation: true,
  enablePredictiveLoading: false,
  enableSmartBatching: false,
};

function App() {
  return (
    <ExperienceProvider config={experienceConfig}>
      <Router>
        <ScrollToTop />
        <div className="app">
          <Navbar />
          <main className="container">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </Router>
    </ExperienceProvider>
  );
}

export default App;
