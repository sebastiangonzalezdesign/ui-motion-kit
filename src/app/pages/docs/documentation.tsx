import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../../components/primitives';
import { Hero } from '../../components';
import { Button, SearchInput } from '../../../components/primitives';
import { CodePreview } from '../../components';
import { Breadcrumb } from '../../../components/navigation';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import type { SearchableItem } from '../../../components/primitives';
import {
  // Documentation section icons
  RocketLaunchIcon,
  WrenchScrewdriverIcon,
  PlayIcon,
  PaintBrushIcon,
  // Quick links icons
  SwatchIcon,
  CubeIcon,
  DocumentTextIcon,
  SparklesIcon,
  // Toggle icon
  Bars3Icon,
  // Additional icons for content sections
  ArchiveBoxIcon,
  AcademicCapIcon,
  BeakerIcon,
  BuildingLibraryIcon,
  Cog6ToothIcon,
  CpuChipIcon,
} from '@heroicons/react/24/outline';
import './design-tokens.scss';

type SectionId =
  | 'getting-started'
  | 'customization'
  | 'motion-system'
  | 'experience-system'
  | 'theming';

const Documentation = () => {
  const [selectedSection, setSelectedSection] = useState<SectionId>('getting-started');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const sections = useMemo(
    () =>
      [
        {
          id: 'getting-started',
          label: 'Getting Started',
          description: 'Installation and setup guide',
        },
        {
          id: 'customization',
          label: 'Customization Guide',
          description: 'Override tokens and components',
        },
        {
          id: 'motion-system',
          label: 'Motion System',
          description: 'Motion foundations and reduced-motion behavior',
        },
        {
          id: 'experience-system',
          label: 'Experience System',
          description: 'Specialized context-aware demo components',
        },
        {
          id: 'theming',
          label: 'Theming',
          description: 'Light/dark mode and extensibility',
        },
      ] as const,
    []
  );

  // Sidebar items with icons
  const sidebarItems = useMemo(
    () => [
      {
        id: 'getting-started',
        label: 'Getting Started',
        description: 'Installation and setup guide',
        icon: <RocketLaunchIcon width="16" height="16" />,
      },
      {
        id: 'customization',
        label: 'Customization Guide',
        description: 'Override tokens and components',
        icon: <WrenchScrewdriverIcon width="16" height="16" />,
      },
      {
        id: 'motion-system',
        label: 'Motion System',
        description: 'Motion foundations and reduced-motion behavior',
        icon: <PlayIcon width="16" height="16" />,
      },
      {
        id: 'experience-system',
        label: 'Experience System',
        description: 'Specialized context-aware demo components',
        icon: <SparklesIcon width="16" height="16" />,
      },
      {
        id: 'theming',
        label: 'Theming',
        description: 'Light/dark mode and extensibility',
        icon: <PaintBrushIcon width="16" height="16" />,
      },
    ],
    []
  );

  // Searchable data for the search component
  const searchableData = useMemo(() => {
    const allData: SearchableItem[] = [];

    // Add sections
    sections.forEach((section) => {
      allData.push({
        label: section.label,
        description: section.description,
        type: 'section',
        category: section.id,
      });
    });

    return allData;
  }, [sections]);

  const handleSearchResultClick = (item: SearchableItem) => {
    if (item.type === 'section') {
      setSelectedSection(item.category as SectionId);
    }
  };

  const tokenCustomizationCode = `// Override design tokens
:root {
  /* Primary color customization */
  --accent-primary: #2563eb;
  --accent-secondary: #9333ea;
  
  /* Typography customization */
  --font-family-ui: 'Inter', system-ui, sans-serif;
  --font-size-base: 1rem;
  
  /* Spacing customization */
  --spacing-2: 0.5rem;
  
  /* Border radius customization */
  --border-radius-md: 8px;
}

/* Dark mode overrides */
[data-theme="dark"] {
  --background-primary: #111827;
  --text-primary: #f9fafb;
}`;

  const componentCustomizationCode = `// Override component styles using SCSS
.button {
  // Your custom button styles
  &--custom {
    background: linear-gradient(45deg, #fe6b8b, #ff8e53);
    border: none;
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(254, 107, 139, 0.3);
    }
  }
}

// Or use CSS-in-JS with styled-components
const CustomButton = styled(Button)\`
  background: linear-gradient(45deg, #fe6b8b, #ff8e53);
  
  &:hover {
    transform: translateY(-2px);
  }
\`;`;

  const motionPhilosophyCode = `@use '../../../styles/abstracts' as *;

.interactive-control {
  transition-duration: motion-duration('fast');
  transition-timing-function: motion-easing('ease-out');
}

.interactive-control {
  @include motion('micro-interaction');

  @include reduced-motion {
    transition: none;
    transform: none;
  }
}`;

  const springPresetsCode = `// Local Framer Motion spring configuration
import { motion } from 'framer-motion';

// Gentle spring - subtle, polished
const gentleSpring = {
  type: "spring",
  stiffness: 300,
  damping: 30
};

// Wobbly spring - playful, bouncy
const wobblySpring = {
  type: "spring",
  stiffness: 400,
  damping: 10
};

// Stiff spring - quick, responsive
const stiffSpring = {
  type: "spring",
  stiffness: 500,
  damping: 40
};

// Usage example
<motion.div
  whileHover={{ scale: 1.05 }}
  transition={gentleSpring}
>
  Hover me for gentle spring animation
</motion.div>`;

  const customThemeCode = `// Create a custom theme by overriding CSS custom properties
:root {
  /* Custom color palette */
  --brand-primary: #3b82f6;
  --brand-secondary: #8b5cf6;
  --accent-primary: #3b82f6;
  
  /* Custom spacing scale */
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  
  /* Custom typography */
  --font-family-ui: 'Inter', system-ui, sans-serif;
  --font-size-base: 1rem;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-bold: 700;
}

/* Dark theme overrides */
[data-theme="dark"] {
  --background-primary: #111827;
  --background-secondary: #1f2937;
  --text-primary: #ffffff;
  --text-secondary: #a3a3a3;
}`;

  // Experience System Code Examples
  const experienceSystemIntroCode = `// Traditional Button vs Smart Button
import { Button, SmartButton } from './src/components/primitives';

// Old way: Just visual variants
<Button variant="primary">Save</Button>
<Button variant="destructive">Delete</Button>

// Experience System: Intent-driven components
<SmartButton 
  intent="primary-action"
  criticality="high"
  userJourneyStage="purchase"
  adaptToUser={true}
>
  Complete Purchase
</SmartButton>

<SmartButton 
  intent="destructive"
  criticality="critical"
  flowPosition="confirmation"
  onInteraction={(type, metadata) => {
    console.log('User interaction:', type, metadata);
  }}
>
  Delete Account
</SmartButton>`;

  const experienceContextCode = `// Experience Context Provider Setup
import { ExperienceProvider } from './src/utils/experience-context';

const experienceConfig = {
  adaptationRules: [
    {
      condition: (context) => context.userType === 'first-time',
      adaptations: [
        {
          componentType: 'button',
          adaptations: {
            guidance: 'show-hints',
            complexity: 'simplified',
          },
        },
      ],
    },
    {
      condition: (context) => context.device === 'mobile',
      adaptations: [
        {
          componentType: 'button',
          adaptations: {
            layout: 'spacious', // Larger touch targets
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
      <YourComponents />
    </ExperienceProvider>
  );
}`;

  const adaptiveComponentCode = `// Components that adapt to user context
import { useExperienceContext } from './src/utils/experience-context';
import { SmartButton } from './src/components/primitives';

function AdaptiveInterface() {
  const { context } = useExperienceContext();
  
  return (
    <div>
      {/* Button adapts based on user type */}
      <SmartButton
        intent="primary-action"
        criticality="high"
        adaptToUser={true}
        learningEnabled={true}
      >
        {context.userType === 'first-time' 
          ? 'Get Started - Click Here!' 
          : 'Continue'
        }
      </SmartButton>
    </div>
  );
}`;

  const intentDrivenCode = `// Intent-driven component design
// Instead of asking "How should this look?"
// Ask "What is the user trying to accomplish?"

import { SmartButton } from './src/components/primitives';

const UserIntentExamples = () => (
  <div>
    {/* Primary Action - The main thing users want to do */}
    <SmartButton intent="primary-action" criticality="high">
      Save Document
    </SmartButton>
    
    {/* Navigation - Moving between sections */}
    <SmartButton 
      intent="navigation" 
      criticality="low"
      userJourneyStage="discovery"
    >
      Learn More
    </SmartButton>
    
    {/* Destructive - Actions that can't be undone */}
    <SmartButton 
      intent="destructive" 
      criticality="critical"
      flowPosition="confirmation"
    >
      Delete Account
    </SmartButton>
    
    {/* Secondary Action - Supporting actions */}
    <SmartButton intent="secondary-action" criticality="medium">
      Share
    </SmartButton>
  </div>
);`;

  const learningSystemCode = `// Track local interactions through the provider context
import { SmartButton } from './src/components/primitives';

function LearningComponent() {
  return (
    <SmartButton
      intent="destructive"
      criticality="critical"
      learningEnabled={true}
      onInteraction={(type, metadata) => {
        // Track user interactions
        console.log('Interaction:', {
          type, // 'hover', 'click', 'focus'
          intent: metadata.intent,
          userType: metadata.userType,
          device: metadata.deviceType,
          timestamp: metadata.timestamp,
        });
      }}
    >
      Delete File
    </SmartButton>
  );
}

// The provider stores aggregate counts in component state.
// It does not persist or send user data, train a model, or guarantee
// an autonomous interface change for every interaction.`;

  return (
    <div className="design-tokens-page">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Documentation', path: '/docs' },
        ]}
        className="documentation-breadcrumb"
      />

      <Hero
        headline="Documentation"
        description="Source-accurate guidance for MUIK Free components, design tokens, motion, theming, and the specialized Experience System demo."
        backgroundColor="brand-light"
        size="md"
        showIllustrations={false}
      />

      <div className={`design-tokens-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Enhanced Sidebar with Search */}
        <aside className={`design-tokens-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-header">
            <h3>Documentation</h3>
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Bars3Icon width="16" height="16" />
            </button>
          </div>

          {!sidebarCollapsed && (
            <>
              <div className="sidebar-search">
                <SearchInput
                  placeholder="Search documentation..."
                  data={searchableData}
                  searchKeys={['label', 'description', 'name']}
                  onResultClick={handleSearchResultClick}
                  renderResult={(item: SearchableItem) => (
                    <div className="search-result-custom">
                      <span className="result-name">{item.label}</span>
                      <span className="result-type">{String(item.type)}</span>
                      {item.description && <span className="result-desc">{item.description}</span>}
                    </div>
                  )}
                />
              </div>

              <nav className="sidebar-nav" role="navigation">
                {sidebarItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedSection(item.id as SectionId)}
                    className={`sidebar-nav-item ${selectedSection === item.id ? 'active' : ''}`}
                    aria-current={selectedSection === item.id ? 'page' : undefined}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-label">{item.label}</span>
                  </button>
                ))}
              </nav>
            </>
          )}
        </aside>

        {/* Main Content */}
        <main className="design-tokens-content">
          {/* Getting Started Section */}
          {selectedSection === 'getting-started' && (
            <section className="token-section">
              <div className="section-header">
                <h2>Getting Started</h2>
                <p>
                  Get up and running with Motion UI Kit in minutes. Follow this guide to install,
                  configure, and start building beautiful interfaces.
                </p>
              </div>

              <div className="doc-content">
                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <ArchiveBoxIcon className="section-icon" />
                    <h3>Installation</h3>
                  </div>
                  <p>
                   Motion UI Kit Free is a public source repository, not an npm package. Use
                   Node.js <code>^20.19.0 or &gt;=22.12.0</code> and npm <code>&gt;=10</code>.
                  </p>
                  <CodePreview
                    title="Source Repository Installation"
                    preview={
                      <div className="installation-preview">
                        <div className="future-feature-notice">
                          <p>
                            Clone the repository, install the locked dependencies with npm, and
                            use the public component barrels.
                          </p>
                        </div>
                      </div>
                    }
                    code={`git clone https://github.com/sebastiangonzalezdesign/ui-motion-kit.git
cd ui-motion-kit
npm ci
npm run dev

# Components are source-exported from src/components
import { Button } from './src/components/primitives';`}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <AcademicCapIcon className="section-icon" />
                    <h3>Setup</h3>
                  </div>
                  <p>Use the public category barrels inside this repository:</p>
                  <CodePreview
                    title="Basic Setup"
                    preview={
                      <div className="setup-preview">
                        <p>
                          Import from the component barrels or copy the required component and
                          style source into another project.
                        </p>
                      </div>
                    }
                    code={`import { Button, Card, Input } from './src/components/primitives';
import { Modal, ToastProvider } from './src/components/feedback';
import { Breadcrumb, Drawer, Tabs } from './src/components/navigation';
import './src/styles/main.scss';`}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <CpuChipIcon className="section-icon" />
                    <h3>First Component</h3>
                  </div>
                  <p>Import and use your first Motion UI Kit component:</p>
                  <CodePreview
                    title="Using Components"
                    preview={
                      <div className="first-component-preview">
                        <Button size="md">My First Button</Button>
                        <p style={{ marginTop: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>
                          A button with native attributes, visible focus, and reduced-motion-aware feedback.
                        </p>
                      </div>
                    }
                    code={`import { Button } from './src/components/primitives';

function MyComponent() {
  return (
    <Button size="md" onClick={() => alert('Hello!')}>
      My First Button
    </Button>
  );
}`}
                  />
                </Card>

                <Card className="doc-card">
                  <h3>Experience System Demo</h3>
                  <p>
                    The public source includes a specialized SmartButton and ExperienceProvider
                    example, demonstrated separately from the core component system.
                  </p>
                  <CodePreview
                    title="Smart Components"
                    preview={
                      <div className="experience-preview">
                        <div className="experience-feature">
                          <SparklesIcon width="20" height="20" />
                          <div>
                            <strong>Intent metadata</strong>
                            <p>SmartButton accepts intent and criticality props</p>
                          </div>
                        </div>
                        <div className="experience-feature">
                          <CubeIcon width="20" height="20" />
                          <div>
                            <strong>Context-aware example</strong>
                            <p>
                              Adjusts selected props from device and accessibility context
                            </p>
                          </div>
                        </div>
                        <div className="experience-feature">
                          <DocumentTextIcon width="20" height="20" />
                          <div>
                            <strong>Usage tracking</strong>
                            <p>Collects local interaction patterns through the demo context</p>
                          </div>
                        </div>
                      </div>
                    }
                    code={`import { SmartButton } from './src/components/primitives';
import { ExperienceProvider } from './src/utils/experience-context';

const experienceConfig = {
  adaptationRules: [
    {
      condition: (context) => context.userType === 'first-time',
      adaptations: [
        {
          componentType: 'button',
          adaptations: {
            guidance: 'show-hints',
            complexity: 'simplified',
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
      <SmartButton 
        intent="primary-action"
        criticality="high"
        adaptToUser={true}
        onInteraction={(type, metadata) => {
          console.log('User interaction:', type, metadata);
        }}
      >
        Complete Purchase
      </SmartButton>
    </ExperienceProvider>
  );
}`}
                  />
                </Card>
              </div>
            </section>
          )}

          {/* Customization Section */}
          {selectedSection === 'customization' && (
            <section className="token-section">
              <div className="section-header">
                <h2>Customization Guide</h2>
                <p>
                  Learn how to customize Motion UI Kit to match your brand. Override design tokens,
                  component styles, and create your unique design system.
                </p>
              </div>

              <div className="doc-content">
                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <BeakerIcon className="section-icon" />
                    <h3>Token Customization</h3>
                  </div>
                  <p>Override design tokens to match your brand:</p>
                  <CodePreview
                    title="Custom Design Tokens"
                    preview={
                      <div className="token-preview">
                        <div className="custom-token-example">
                          <h4 style={{ color: '#9333ea' }}>Custom Branded Colors</h4>
                          <p>This preview shows custom purple brand colors in action.</p>
                          <Button size="sm" style={{ background: '#9333ea' }}>
                            Custom Button
                          </Button>
                        </div>
                      </div>
                    }
                    code={tokenCustomizationCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <Cog6ToothIcon className="section-icon" />
                    <h3>Component Overrides</h3>
                  </div>
                  <p>Customize individual components with CSS or styled-components:</p>
                  <CodePreview
                    title="Component Styling"
                    preview={
                      <div className="component-override-preview">
                        <div className="gradient-button-example">
                          <p>Example of a custom gradient button with hover effects:</p>
                          <Button
                            size="md"
                            style={{
                              background: 'linear-gradient(45deg, #fe6b8b, #ff8e53)',
                              border: 'none',
                              color: 'white',
                            }}
                          >
                            Gradient Button
                          </Button>
                        </div>
                      </div>
                    }
                    code={componentCustomizationCode}
                  />
                </Card>
              </div>
            </section>
          )}

          {/* Motion System Section */}
          {selectedSection === 'motion-system' && (
            <section className="token-section">
              <div className="section-header">
                <h2>Motion System</h2>
                <p>
                  Review the implemented Sass motion foundations, component transitions, and
                  reduced-motion behavior.
                </p>
              </div>

              <div className="doc-content">
                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <PlayIcon className="section-icon" />
                    <h3>Motion Philosophy</h3>
                  </div>
                  <p>Our approach to motion design follows three core principles:</p>
                  <CodePreview
                    title="Motion Design Principles"
                    preview={
                      <div className="motion-philosophy-preview">
                        <div className="principle">
                          <strong>1. Purposeful:</strong> Every animation serves a clear purpose
                        </div>
                        <div className="principle">
                          <strong>2. Consistent:</strong> Systematic timing and easing curves
                        </div>
                        <div className="principle">
                          <strong>3. Delightful:</strong> Subtle personality without distraction
                        </div>
                      </div>
                    }
                    code={motionPhilosophyCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <RocketLaunchIcon className="section-icon" />
                    <h3>Spring Presets</h3>
                  </div>
                  <p>Local Framer Motion spring configurations for common use cases:</p>
                  <CodePreview
                    title="Spring Animation System"
                    preview={
                      <div className="spring-preview">
                        <p>
                          Apply the displayed spring objects to Framer Motion elements. These
                          buttons keep the native MUIK component behavior.
                        </p>
                        <div className="spring-examples">
                          <Button size="sm" style={{ marginRight: '0.5rem' }}>
                            Gentle Spring
                          </Button>
                          <Button size="sm" style={{ marginRight: '0.5rem' }}>
                            Wobbly Spring
                          </Button>
                          <Button size="sm">Stiff Spring</Button>
                        </div>
                      </div>
                    }
                    code={springPresetsCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <SparklesIcon className="section-icon" />
                    <h3>Reduced-Motion Architecture</h3>
                  </div>
                  <p>
                    Framer Motion uses a runtime preference adapter and component-local policies:
                  </p>
                  <CodePreview
                    title="Reduced-Motion Handling"
                    preview={
                      <div className="semantic-motion-preview">
                        <div className="motion-example">
                          <strong>Micro-interactions:</strong> Subtle feedback for user actions
                        </div>
                        <div className="motion-example">
                          <strong>Entrance animations:</strong> Welcome users with purposeful motion
                        </div>
                        <div className="motion-example">
                          <strong>Emphasis motion:</strong> Draw attention when needed
                        </div>
                        <div className="motion-example">
                          <strong>Reduced motion:</strong> Immediate or static states without
                          unnecessary travel
                        </div>
                      </div>
                    }
                    code={`import { useReducedMotionPreference } from './src/utils/motion';

const shouldReduceMotion = useReducedMotionPreference();

<motion.div
  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
/>`}
                  />
                  <p className="section-note">
                    Reviewed CSS utilities explicitly stop decorative animation. A temporary
                    global 0.01ms fallback remains for legacy transitions.
                  </p>
                </Card>
              </div>
            </section>
          )}

          {/* Experience System Section */}
          {selectedSection === 'experience-system' && (
            <section className="token-section">
              <div className="section-header">
                <h2>Experience System</h2>
                <p>
                  A specialized public demo of intent-driven components and local interaction
                  tracking. It is not the core positioning for the MUIK component library.
                </p>
              </div>

              <div className="doc-content">
                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <CpuChipIcon className="section-icon" />
                    <h3>Intent and Context</h3>
                  </div>
                  <p>
                    <strong>
                      The demo adds intent metadata and context-driven prop adjustments to a
                      standard Button.
                    </strong>
                  </p>

                  <div className="philosophy-comparison">
                    <div className="comparison-side">
                      <h4>Traditional Approach</h4>
                      <ul>
                        <li>Static visual variants</li>
                        <li>One-size-fits-all design</li>
                        <li>Developer-focused APIs</li>
                        <li>Visual consistency priority</li>
                      </ul>
                    </div>
                    <div className="comparison-side">
                      <h4>Experience System</h4>
                      <ul>
                        <li>Intent-driven components</li>
                        <li>Context-aware adaptation</li>
                        <li>User-focused APIs</li>
                        <li>Local usage metadata</li>
                      </ul>
                    </div>
                  </div>

                  <CodePreview
                    title="Button vs SmartButton"
                    preview={
                      <div className="experience-comparison-preview">
                        <div className="old-way">
                          <h5>Old Way:</h5>
                          <code>&lt;Button variant="primary"&gt;Save&lt;/Button&gt;</code>
                        </div>
                        <div className="new-way">
                          <h5>Experience System:</h5>
                          <code>
                            &lt;SmartButton intent="primary-action" criticality="high"
                            adaptToUser&gt;Save&lt;/SmartButton&gt;
                          </code>
                        </div>
                      </div>
                    }
                    code={experienceSystemIntroCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <RocketLaunchIcon className="section-icon" />
                    <h3>Quick Start</h3>
                  </div>
                  <p>Set up the Experience System with context providers:</p>
                  <CodePreview
                    title="Experience Provider Setup"
                    preview={
                      <div className="setup-preview">
                        <p>
                          Wrap the demo with ExperienceProvider to provide the current context
                        </p>
                        <div className="feature-list">
                          <div>✅ Automatic device detection</div>
                          <div>✅ Accessibility preference detection</div>
                          <div>✅ In-memory usage counters</div>
                          <div>✅ Component adaptation rules</div>
                        </div>
                      </div>
                    }
                    code={experienceContextCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <BuildingLibraryIcon className="section-icon" />
                    <h3>Intent-Driven Design</h3>
                  </div>
                  <p>
                    Developers declare the intent and criticality of an action:
                  </p>
                  <CodePreview
                    title="Intent-Based Components"
                    preview={
                      <div className="intent-preview">
                        <div className="intent-example">
                          <span className="intent-badge primary">primary-action</span>
                          <span>The main thing users want to do</span>
                        </div>
                        <div className="intent-example">
                          <span className="intent-badge destructive">destructive</span>
                          <span>Actions that can't be undone</span>
                        </div>
                        <div className="intent-example">
                          <span className="intent-badge navigation">navigation</span>
                          <span>Moving between sections</span>
                        </div>
                        <div className="intent-example">
                          <span className="intent-badge secondary">secondary-action</span>
                          <span>Supporting actions</span>
                        </div>
                      </div>
                    }
                    code={intentDrivenCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <Cog6ToothIcon className="section-icon" />
                    <h3>Adaptive Components</h3>
                  </div>
                  <p>The demo can adjust selected button props from the supplied user context:</p>
                  <CodePreview
                    title="Context-Aware Adaptation"
                    preview={
                      <div className="adaptive-preview">
                        <div className="adaptation-example">
                          <strong>📱 Mobile Users:</strong> Larger touch targets, simplified layouts
                        </div>
                        <div className="adaptation-example">
                          <strong>🆕 First-time Users:</strong> More guidance, prominent primary
                          actions
                        </div>
                        <div className="adaptation-example">
                          <strong>⚡ Power Users:</strong> Streamlined interfaces, advanced features
                        </div>
                        <div className="adaptation-example">
                          <strong>♿ Accessibility:</strong> Reduced motion and large-font context
                        </div>
                      </div>
                    }
                    code={adaptiveComponentCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <AcademicCapIcon className="section-icon" />
                    <h3>Interaction Tracking</h3>
                  </div>
                  <p>SmartButton can report interactions and increment local usage counters:</p>
                  <CodePreview
                    title="Interaction Metadata"
                    preview={
                      <div className="learning-preview">
                        <div className="learning-example">
                          <strong>Usage Patterns:</strong> Track how users interact with components
                        </div>
                        <div className="learning-example">
                          <strong>Mistake Prevention:</strong> Reduce prominence of frequently
                          misclicked actions
                        </div>
                        <div className="learning-example">
                          <strong>Current scope:</strong> Aggregate counts in provider state
                        </div>
                        <div className="learning-example">
                          <strong>Persistence:</strong> Not included by the demo provider
                        </div>
                      </div>
                    }
                    code={learningSystemCode}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <CubeIcon className="section-icon" />
                    <h3>Try the Interactive Demo</h3>
                  </div>
                  <p>Experience the system in action with our interactive demonstration:</p>
                  <div className="demo-link-container">
                    <Link to="/examples/experience-demo" className="demo-link">
                      <SparklesIcon width="20" height="20" />
                      Open Experience System Demo
                      <span className="demo-description">
                        Inspect the current intent, device and interaction demo
                      </span>
                    </Link>
                  </div>
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <DocumentTextIcon className="section-icon" />
                    <h3>Implementation Guide</h3>
                  </div>
                  <div className="implementation-steps">
                    <div className="step">
                      <h4>1. Basic Setup</h4>
                      <p>Import ExperienceProvider from src/utils/experience-context.ts</p>
                    </div>
                    <div className="step">
                      <h4>2. Replace Components</h4>
                      <p>Gradually replace Button with SmartButton from components/primitives</p>
                    </div>
                    <div className="step">
                      <h4>3. Define Intent</h4>
                      <p>Add intent and criticality props to clarify component purpose</p>
                    </div>
                    <div className="step">
                      <h4>4. Enable Tracking</h4>
                      <p>Optionally enable the provider's in-memory usage counters</p>
                    </div>
                    <div className="step">
                      <h4>5. Customize Rules</h4>
                      <p>Define your own adaptation rules for specific user contexts</p>
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          )}

          {/* Theming Section */}
          {selectedSection === 'theming' && (
            <section className="token-section">
              <div className="section-header">
                <h2>Theming</h2>
                <p>
                  Master light/dark mode theming and learn to extend the design system with your own
                  custom themes.
                </p>
              </div>

              <div className="doc-content">
                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <PaintBrushIcon className="section-icon" />
                    <h3>Theme Toggle</h3>
                  </div>
                  <p>Implement theme switching with our ThemeToggle component:</p>
                  <CodePreview
                    title="Theme Toggle Component"
                    preview={
                      <div className="theme-preview">
                        <p>Click the theme toggle to switch between light and dark modes:</p>
                        <div className="theme-toggle-demo">
                          <ThemeToggle />
                          <span className="toggle-description">
                            Theme toggle with native keyboard and reduced-motion behavior
                          </span>
                        </div>
                      </div>
                    }
                    code={`import ThemeToggle from './src/app/components/ThemeToggle/ThemeToggle';

function App() {
  return (
    <div>
      <header>
        <ThemeToggle />
      </header>
      {/* Your app content */}
    </div>
  );
}

// The ThemeToggle component automatically:
// - Persists theme choice in localStorage
// - Applies theme to document.documentElement
// - Removes unnecessary icon motion when reduced motion is enabled
// - Supports keyboard navigation`}
                  />
                </Card>

                <Card className="doc-card">
                  <div className="card-header-with-icon">
                    <BeakerIcon className="section-icon" />
                    <h3>Custom Themes</h3>
                  </div>
                  <p>Create custom themes by overriding CSS custom properties:</p>
                  <CodePreview
                    title="Custom Theme Creation"
                    preview={
                      <div className="custom-theme-preview">
                        <p>Example of a custom blue theme with different spacing and typography.</p>
                        <div className="theme-example">
                          <h4>Custom Theme Preview</h4>
                          <Button size="sm">Themed Button</Button>
                        </div>
                      </div>
                    }
                    code={customThemeCode}
                  />
                </Card>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Quick Links */}
      <section className="quick-links">
        <h2>Quick Links</h2>
        <div className="links-grid">
          <Card>
            <div className="quick-link-header">
              <SwatchIcon width="20" height="20" />
              <h3>Design Tokens</h3>
            </div>
            <p>Explore the complete token system</p>
            <Link to="/docs/design-tokens">
              <Button size="sm" variant="outline">
                View Tokens
              </Button>
            </Link>
          </Card>
          <Card>
            <div className="quick-link-header">
              <CubeIcon width="20" height="20" />
              <h3>Components</h3>
            </div>
            <p>Browse all available components</p>
            <Link to="/docs/components">
              <Button size="sm" variant="outline">
                View Components
              </Button>
            </Link>
          </Card>
          <Card>
            <div className="quick-link-header">
              <DocumentTextIcon width="20" height="20" />
              <h3>Changelog</h3>
            </div>
            <p>See what's new and improved</p>
            <Link to="/docs/changelog">
              <Button size="sm" variant="outline">
                View Updates
              </Button>
            </Link>
          </Card>
        </div>
      </section>

    </div>
  );
};

export default Documentation;
