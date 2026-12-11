import { Link } from 'react-router-dom';
import { Card, Button } from '../../../components/primitives';
import { Hero } from '../../components';
import { Breadcrumb } from '../../../components/navigation';
import {
  ArrowPathIcon,
  CheckCircleIcon,
  DocumentTextIcon,
  PaintBrushIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import './changelog.scss';

interface ChangelogEntry {
  id: string;
  title: string;
  date?: string;
  description: string;
  changes: {
    category: 'architecture' | 'accessibility' | 'motion' | 'quality';
    items: string[];
  }[];
}

interface RoadmapItem {
  status: 'In progress' | 'Planned' | 'Under consideration';
  title: string;
  description: string;
  items: string[];
}

const changelogEntries: ChangelogEntry[] = [
  {
    id: 'public-content-alignment',
    title: 'Public product and content alignment',
    description:
      'Current-source alignment for the Home page, documentation, token explorer, component catalog, examples, and project roadmap.',
    changes: [
      {
        category: 'quality',
        items: [
          'Positioned MUIK Free as a React component library and design-system playground',
          'Corrected source installation, public import paths, and package availability claims',
          'Aligned component examples, token values, and interaction descriptions with the implementation',
          'Removed obsolete Pro-only labels and unsupported Experience System claims from the primary Free experience',
        ],
      },
    ],
  },
  {
    id: 'release-readiness',
    title: 'Public release readiness',
    date: '2026-12-11',
    description:
      'Validated and clarified the public Free repository without changing its component API surface.',
    changes: [
      {
        category: 'architecture',
        items: [
          'Established public Free package identity and repository metadata',
          'Corrected public prop type exports and compatibility re-exports',
          'Clarified source-repository installation and Node.js requirements',
        ],
      },
      {
        category: 'quality',
        items: [
          'Validated the full test suite, lint, TypeScript, application build, and Storybook build',
          'Added a SmartButton regression test preventing internal adaptive metadata from reaching the DOM',
          'Marked historical repository documents as archival context',
        ],
      },
    ],
  },
  {
    id: 'reduced-motion-interactions',
    title: 'Interactive and decorative reduced motion',
    date: '2026-12-11',
    description:
      'Completed explicit reduced-motion policies across interactive feedback and remaining decorative motion.',
    changes: [
      {
        category: 'motion',
        items: [
          'Updated Button, Checkbox, IconButton, ThemeToggle, and CopyButton interaction feedback',
          'Stopped decorative CSS utility loops while preserving static states and confirmation feedback',
          'Kept Home and Motion Showcase content immediately visible under reduced motion',
          'Retained the global 0.01ms fallback for legacy transitions not yet covered by targeted policies',
        ],
      },
    ],
  },
  {
    id: 'reduced-motion-state',
    title: 'Route, loading, overlay, and state reduced motion',
    date: '2026-12-11',
    description:
      'Added live reduced-motion preference handling across route, loading, and state-transition surfaces.',
    changes: [
      {
        category: 'motion',
        items: [
          'Removed route entrance and exit travel while preserving route visibility',
          'Updated Spinner, ProgressIndicator, Input, and loading feedback',
          'Updated Modal, Drawer, Command Palette, Tabs, Toast, and state-transition motion',
          'Subscribed mounted components to operating-system preference changes at runtime',
        ],
      },
    ],
  },
  {
    id: 'component-and-token-hardening',
    title: 'Component and design-system hardening',
    date: '2026-12-11',
    description:
      'Hardened core interactions, accessibility, compatibility exports, tokens, and overlay architecture.',
    changes: [
      {
        category: 'accessibility',
        items: [
          'Fixed Checkbox controlled and uncontrolled state, native labels, indeterminate state, errors, and refs',
          'Added Toggle controlled state, switch semantics, loading behavior, labels, and refs',
          'Corrected Select controlled state, default values, placeholders, floating labels, and validation associations',
          'Added Modal and Drawer naming, focus containment, focus restoration, Escape dismissal, and scroll coordination',
          'Added Command Palette controlled state, active-descendant keyboard behavior, disabled commands, and dialog semantics',
          'Forwarded Button native attributes, accessible names, and refs',
        ],
      },
      {
        category: 'architecture',
        items: [
          'Established canonical Breadcrumb, SmartButton, and Modal implementations with compatibility exports',
          'Consolidated semantic theme mappings while preserving compatibility aliases',
          'Centralized z-index ownership and corrected modal, drawer, palette, popover, toast, and tooltip layering',
          'Aligned Sass motion functions and public duration, easing, and preset usage',
        ],
      },
    ],
  },
  {
    id: 'initial-public-release',
    title: 'Initial public Free release',
    date: '2025-09-14',
    description:
      'Initial source release of the React, TypeScript, SCSS, Framer Motion component library and design-system demo.',
    changes: [
      {
        category: 'architecture',
        items: [
          'Published the public component catalog and interactive examples',
          'Added light and dark themes, design tokens, Storybook, and TypeScript component types',
          'Included the specialized SmartButton and Experience demo as source examples',
        ],
      },
    ],
  },
];

const roadmapItems: RoadmapItem[] = [
  {
    status: 'In progress',
    title: 'Documentation and developer experience',
    description: 'Continue verifying examples and source-based guidance during portfolio preparation.',
    items: [
      'Finish content consistency reviews across all public routes',
      'Keep code snippets aligned with public exports and current prop types',
      'Improve setup and contribution guidance as source workflows evolve',
    ],
  },
  {
    status: 'Planned',
    title: 'Accessibility verification',
    description: 'Expand evidence beyond existing focused component tests.',
    items: [
      'Add broader keyboard and screen-reader verification for representative flows',
      'Review remaining unnamed icon-only and generated-label cases',
      'Document verified component-level behavior without making a blanket conformance claim',
    ],
  },
  {
    status: 'Planned',
    title: 'Examples and regression coverage',
    description: 'Increase practical coverage for the exported Free components.',
    items: [
      'Add stories and focused tests for currently underrepresented components',
      'Exercise controlled and uncontrolled combinations across form controls',
      'Validate additional navigation and overlay integration flows',
    ],
  },
  {
    status: 'Under consideration',
    title: 'Bundle and dependency maintenance',
    description: 'Evaluate measured improvements without changing working behavior.',
    items: [
      'Investigate route-level code splitting for the application bundle',
      'Monitor dependency audit findings and Sass deprecations',
      'Assess dependency upgrades only when release value is demonstrated',
    ],
  },
  {
    status: 'Under consideration',
    title: 'Token architecture and package distribution',
    description: 'Future opportunities, not committed release work or a current npm offering.',
    items: [
      'Explore additional semantic token documentation and theme validation',
      'Assess package boundaries and publishing requirements before any distribution commitment',
    ],
  },
];

const Changelog = () => {
  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    });

  const categoryLabels: Record<ChangelogEntry['changes'][number]['category'], string> = {
    architecture: 'Architecture',
    accessibility: 'Accessibility and behavior',
    motion: 'Motion and reduced motion',
    quality: 'Quality and release readiness',
  };

  const categoryIcons = {
    architecture: ArrowPathIcon,
    accessibility: CheckCircleIcon,
    motion: SparklesIcon,
    quality: DocumentTextIcon,
  };

  return (
    <div className="changelog-page">
      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Changelog', path: '/docs/changelog' },
        ]}
        className="changelog-breadcrumb"
      />

      <Hero
        headline="Changelog & Roadmap"
        description="Completed MUIK Free engineering milestones and future opportunities based on the current public source repository."
        backgroundColor="brand-medium"
        borderRadius="lg"
        size="md"
        showIllustrations={false}
      />

      <section className="current-version">
        <Card className="card--highlight current-version-card">
          <div className="current-version-header">
            <div className="version-info">
              <h2>Public source repository</h2>
              <span className="version-badge version-badge--minor">Free</span>
            </div>
            <div className="version-actions">
              <a
                href="https://github.com/sebastiangonzalezdesign/ui-motion-kit"
                target="_blank"
                rel="noreferrer"
              >
                <Button size="sm">View on GitHub</Button>
              </a>
            </div>
          </div>
          <p className="current-version-description">
            MUIK Free is distributed as a public repository, not as an npm package. The current
            source includes reusable components, semantic tokens, themes, motion policies, examples,
            tests, and documentation.
          </p>
          <div className="release-stats">
            <div className="stat">
              <span className="stat-number">130</span>
              <span className="stat-label">Passing tests</span>
            </div>
            <div className="stat">
              <span className="stat-number">5</span>
              <span className="stat-label">Public categories</span>
            </div>
          </div>
        </Card>
      </section>

      <section className="changelog-entries">
        <h2 className="section-heading">Completed work</h2>
        <div className="entries-list">
          {changelogEntries.map((entry, index) => (
            <Card
              key={entry.id}
              className={`changelog-entry ${index === 0 ? 'latest' : ''}`}
            >
              <div className="entry-header">
                <div className="version-info">
                  <h3>{entry.title}</h3>
                  <span className="entry-date">
                    {entry.date ? formatDate(entry.date) : 'Current source alignment'}
                  </span>
                </div>
              </div>
              <p className="entry-description">{entry.description}</p>
              <div className="entry-changes">
                {entry.changes.map((changeGroup) => {
                  const Icon = categoryIcons[changeGroup.category];
                  return (
                    <div key={changeGroup.category} className="change-group">
                      <h4 className="change-category change-category--info">
                        <Icon className="category-icon" />
                        {categoryLabels[changeGroup.category]}
                      </h4>
                      <ul className="change-list">
                        {changeGroup.items.map((item) => (
                          <li key={item} className="change-item">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        <h2 className="section-heading">Roadmap opportunities</h2>
        <p className="roadmap-intro">
          Statuses describe direction and priority, not release commitments. No delivery dates are
          attached to these opportunities.
        </p>
        <div className="entries-list">
          {roadmapItems.map((item, index) => (
            <Card key={item.title} className={`roadmap-item ${index === 0 ? 'upcoming' : 'future'}`}>
              <div className="entry-header">
                <div className="version-info">
                  <h3>{item.title}</h3>
                  <span className="version-badge version-badge--minor">{item.status}</span>
                </div>
              </div>
              <p className="entry-description">{item.description}</p>
              <div className="entry-changes">
                <div className="change-group">
                  <h4 className="change-category change-category--info">
                    <ArrowPathIcon className="category-icon" />
                    Scope
                  </h4>
                  <ul className="change-list">
                    {item.items.map((scopeItem) => (
                      <li key={scopeItem} className="change-item">
                        {scopeItem}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="version-navigation">
        <h3>Explore the current source</h3>
        <div className="nav-grid">
          <Card>
            <div className="nav-card-header">
              <PaintBrushIcon className="nav-card-icon" />
              <h4>Design Tokens</h4>
            </div>
            <p>Inspect primitive, semantic, and compatibility tokens.</p>
            <Link to="/docs/design-tokens">
              <Button size="sm" variant="outline">
                View Tokens
              </Button>
            </Link>
          </Card>
          <Card>
            <div className="nav-card-header">
              <DocumentTextIcon className="nav-card-icon" />
              <h4>Documentation</h4>
            </div>
            <p>Review installation, motion, theming, and source examples.</p>
            <Link to="/docs">
              <Button size="sm" variant="outline">
                Read Docs
              </Button>
            </Link>
          </Card>
          <Card>
            <div className="nav-card-header">
              <CheckCircleIcon className="nav-card-icon" />
              <h4>Components</h4>
            </div>
            <p>Browse the public component inventory and interactive examples.</p>
            <Link to="/docs/components">
              <Button size="sm" variant="outline">
                View Components
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Changelog;
