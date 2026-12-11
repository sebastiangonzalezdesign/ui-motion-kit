import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouteMotion } from './utils/motion';
import { ExperienceProvider, type ExperienceSystemConfig } from './utils/experience-context';
import { Navbar, Footer } from './app/components';
import { ScrollToTop } from './components/layout';
import {
  Home,
  DesignTokens,
  Components,
  Documentation,
  Changelog,
  Buttons,
  Cards,
  Modals,
  ExperienceDemo,
  ConfirmationFlow,
  TabsPage,
  ToastPage,
  CommandPalettePage,
  DrawerPage,
  InputsPage,
  TogglesPage,
  NavbarPage,
  SidebarPage,
  LoadersPage,
  MicroInteractionsPage,
  PageTransitionsPage,
  BreadcrumbPage,
} from './app/pages';

export function AnimatedRoutes() {
  const location = useLocation();
  const routeMotion = useRouteMotion();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Home />
            </motion.div>
          }
        />
        <Route
          path="/docs/design-tokens"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <DesignTokens />
            </motion.div>
          }
        />
        <Route
          path="/docs/components"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Components />
            </motion.div>
          }
        />
        <Route
          path="/docs"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Documentation />
            </motion.div>
          }
        />
        <Route
          path="/docs/changelog"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Changelog />
            </motion.div>
          }
        />
        {/* Component example routes */}
        <Route
          path="/examples/buttons"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Buttons />
            </motion.div>
          }
        />
        <Route
          path="/examples/experience-demo"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <ExperienceDemo />
            </motion.div>
          }
        />
        <Route
          path="/examples/confirmation-flow"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <ConfirmationFlow />
            </motion.div>
          }
        />
        <Route
          path="/examples/cards"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Cards />
            </motion.div>
          }
        />
        <Route
          path="/examples/modals"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Modals />
            </motion.div>
          }
        />
        <Route
          path="/examples/tabs"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <TabsPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/toast"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <ToastPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/command-palette"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <CommandPalettePage />
            </motion.div>
          }
        />
        <Route
          path="/examples/drawer"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <DrawerPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/inputs"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <InputsPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/toggles"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <TogglesPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/navbar"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <NavbarPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/sidebar"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <SidebarPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/loaders"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <LoadersPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/micro-interactions"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <MicroInteractionsPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/page-transitions"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <PageTransitionsPage />
            </motion.div>
          }
        />
        <Route
          path="/examples/breadcrumb"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <BreadcrumbPage />
            </motion.div>
          }
        />
        {/* Legacy routes for backward compatibility */}
        <Route
          path="/buttons"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Buttons />
            </motion.div>
          }
        />
        <Route
          path="/cards"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Cards />
            </motion.div>
          }
        />
        <Route
          path="/modals"
          element={
            <motion.div
              initial={routeMotion.initial}
              animate="in"
              exit="out"
              variants={routeMotion.variants}
              transition={routeMotion.transition}
            >
              <Modals />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

// Basic Experience System configuration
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
