import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, Button } from '../../components/primitives';
import { Hero, MotionShowcase } from '../components';
import ProBadge from '../../components/ProBadge';
import { featureFlags } from '../../utils/featureFlags';
import { useReducedMotionPreference } from '../../utils/motion';
import {
  CursorArrowRaysIcon,
  RectangleStackIcon,
  Squares2X2Icon,
  SparklesIcon,
  ArrowRightIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import './Home.scss';

const Home = () => {
  const shouldReduceMotion = useReducedMotionPreference();

  return (
    <main className="home page">
      <Hero
        headline="Build expressive interfaces with systematic motion."
        description="A React component library combining reusable UI patterns, design-system foundations, and accessible motion. Explore the components, tokens, and implementation examples."
        backgroundColor="brand-gradient"
        borderRadius="lg"
        size="lg"
        actions={
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 17 }}
            >
              <Link to="/examples/buttons" style={{ color: 'inherit', textDecoration: 'none' }}>
                <Button size="md">Explore Components</Button>
              </Link>
            </motion.div>
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 17 }}
            >
              <Link to="/docs" style={{ color: 'inherit', textDecoration: 'none' }}>
                <Button size="md" variant="outline">
                  View Documentation
                </Button>
              </Link>
            </motion.div>
          </div>
        }
      />

      {/* Motion-First Philosophy Section */}
      <motion.section
        className="motion-philosophy"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.8, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <motion.div
          className="section-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-heading-xl">Motion as a system, not an afterthought</h2>
          <p className="text-body-lg">
            Explore reusable duration, easing, interaction, and reduced-motion patterns alongside
            the source that implements them. Motion stays explicit, theme-aware, and reviewable.
          </p>
        </motion.div>

        {/* Interactive Motion Token Demo */}
        <div className="motion-demo-chips">
          <motion.div
            className="motion-demo-chip"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.1, ease: 'easeOut' }}
          >
            motion-fast (150ms)
          </motion.div>
          <motion.div
            className="motion-demo-chip"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeInOut' }}
          >
            motion-normal (300ms)
          </motion.div>
          <motion.div
            className="motion-demo-chip"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 17 }}
          >
            ease-spring
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.6 }}
          viewport={{ once: true }}
        >
          <Link to="/docs/design-tokens" style={{ color: 'inherit', textDecoration: 'none' }}>
            <Button variant="outline">Explore Motion Tokens</Button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.div
        className="features-header"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <h2 className="text-heading-xl">A practical motion UI kit</h2>
        <p className="text-body-lg">
          Reusable React components, semantic design tokens, interaction patterns, and developer
          examples for expressive product interfaces.
        </p>
      </motion.div>

      <section className="feature-cards-grid grid grid-3">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut', delay: shouldReduceMotion ? 0 : 0.2 }}
          viewport={{ once: true }}
        >
          <Card variant="icon" icon={CursorArrowRaysIcon}>
            <h3>Reusable components</h3>
            <p>TypeScript components for forms, feedback, navigation, loading, and layout.</p>
            <Link to="/examples/buttons" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Button variant="ghost" size="sm">
                View Examples
              </Button>
            </Link>
          </Card>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut', delay: shouldReduceMotion ? 0 : 0.4 }}
          viewport={{ once: true }}
        >
          <Card variant="icon" icon={RectangleStackIcon}>
            <h3>Design tokens and themes</h3>
            <p>Semantic Sass and CSS tokens for color, type, spacing, motion, layers, and themes.</p>
            <Link to="/examples/cards" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Button variant="ghost" size="sm">
                View Examples
              </Button>
            </Link>
          </Card>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut', delay: shouldReduceMotion ? 0 : 0.6 }}
          viewport={{ once: true }}
        >
          <Card variant="icon" icon={Squares2X2Icon}>
            <h3>Accessible interaction patterns</h3>
            <p>Keyboard behavior, focus management, announcements, and reduced-motion support.</p>
            <Link to="/examples/modals" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Button variant="ghost" size="sm">
                View Examples
              </Button>
            </Link>
          </Card>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut', delay: shouldReduceMotion ? 0 : 0.8 }}
          viewport={{ once: true }}
        >
          <Card variant="icon" icon={SparklesIcon}>
            <h3>Interactive documentation</h3>
            <p>Live examples, Storybook stories, source-driven token previews, and focused tests.</p>
            <Link
              to="/docs"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              <Button variant="ghost" size="sm">
                View Documentation
              </Button>
            </Link>
          </Card>
        </motion.div>
      </section>

      {/* Motion Token Showcase */}
      <MotionShowcase />

      <motion.section
        className="roadmap-preview"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <div className="section-header">
          <h2 className="text-heading-xl">What's included</h2>
          <p className="text-body-lg">
            A public implementation you can inspect, test, and reuse as component source.
          </p>
        </div>
        <div className="roadmap-cards">
          <Card>
            <h4>Component source</h4>
            <p>Buttons, forms, cards, overlays, navigation, loading states, and feedback.</p>
          </Card>
          <Card>
            <h4>Design-system foundations</h4>
            <p>Semantic themes, typography, spacing, shadows, layering, and motion tokens.</p>
          </Card>
          <Card>
            <h4>Verified examples</h4>
            <p>Interactive routes, Storybook stories, accessibility tests, and reduced-motion checks.</p>
          </Card>
        </div>
        <motion.div
          className="roadmap-cta"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Link to="/docs/changelog" style={{ color: 'inherit', textDecoration: 'none' }}>
            <Button variant="outline" icon={<ArrowRightIcon />}>
              View Changelog
            </Button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Pro-only content section */}
      {featureFlags.enableProFeatures && (
        <motion.section
          className="pro-features"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <h2 className="text-heading-lg">
            🎉 Welcome Pro User! <ProBadge variant="premium" />
          </h2>
          <p className="text-body-md">
            You have access to exclusive premium templates, advanced components, and priority
            support.
          </p>
          <div>
            <Button variant="outline">Access Pro Dashboard</Button>
          </div>
        </motion.section>
      )}

      <motion.section
        className="github-cta"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <h3>Explore the source</h3>
        <p>
          Review the component implementation, token system, examples, and tests in the public
          repository.
        </p>
        <p>
          MUIK is an open-source project for developers and design engineers building motion-aware
          interfaces.
        </p>
        <motion.div
          className="github-button"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 17 }}
        >
          <a
            href="https://github.com/sebastiangonzalezdesign/ui-motion-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="github-button"
          >
            <Button variant="outline" icon={<StarIcon />}>
              Star on GitHub
            </Button>
          </a>
        </motion.div>
      </motion.section>
    </main>
  );
};

export default Home;
