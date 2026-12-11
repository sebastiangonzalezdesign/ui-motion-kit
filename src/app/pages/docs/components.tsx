import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card } from '../../../components/primitives';
import { Hero } from '../../components';
import { Button, SearchInput } from '../../../components/primitives';
import { Breadcrumb } from '../../../components/navigation';
import type { SearchableItem } from '../../../components/primitives';
import {
  // Category icons
  CubeIcon,
  MapIcon,
  ChatBubbleBottomCenterTextIcon,
  PlayIcon,
  // Philosophy icons
  SwatchIcon,
  UserGroupIcon,
  DevicePhoneMobileIcon,
  PaintBrushIcon,
  // Toggle icon
  Bars3Icon,
} from '@heroicons/react/24/outline';
import './design-tokens.scss';

interface ComponentItem {
  id: string;
  name: string;
  description: string;
  status: 'available';
  path: string;
}

interface ComponentCategory {
  id: string;
  name: string;
  description: string;
  components: ComponentItem[];
}

const Components = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('ui-basics');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Initialize category from URL params on mount
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      const categoryAliases: Record<string, string> = {
        'experience-system': 'examples',
        motion: 'examples',
      };
      setSelectedCategory(categoryAliases[categoryParam] ?? categoryParam);
    }
  }, [searchParams]);

  // Update URL when category changes
  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchParams({ category: categoryId });
  };

  const categories: ComponentCategory[] = useMemo(
    () => [
      {
        id: 'ui-basics',
        name: 'Form and interaction primitives',
        description: 'Exported controls for everyday product interfaces',
        components: [
          {
            id: 'buttons',
            name: 'Button',
            description:
              'Native button attributes, forwarded ref, variants, sizes, and reduced-motion feedback',
            status: 'available',
            path: '/examples/buttons',
          },
          {
            id: 'icon-button',
            name: 'IconButton',
            description: 'Compact icon actions with required accessible names and interaction feedback',
            status: 'available',
            path: '/examples/buttons',
          },
          {
            id: 'input',
            name: 'Input',
            description:
              'Controlled and uncontrolled text fields with labels, validation, clear and loading states',
            status: 'available',
            path: '/examples/inputs',
          },
          {
            id: 'select',
            name: 'Select',
            description:
              'Native select options with controlled values, floating labels, validation and ARIA associations',
            status: 'available',
            path: '/examples/inputs',
          },
          {
            id: 'checkbox',
            name: 'Checkbox',
            description:
              'Native checkbox control with labels, descriptions, errors and indeterminate state',
            status: 'available',
            path: '/examples/inputs',
          },
          {
            id: 'toggle',
            name: 'Toggle',
            description:
              'Controlled or uncontrolled switch semantics with onChange and onToggle callbacks',
            status: 'available',
            path: '/examples/toggles',
          },
        ],
      },
      {
        id: 'display',
        name: 'Display and status',
        description: 'Reusable containers and progress feedback',
        components: [
          {
            id: 'card',
            name: 'Card',
            description: 'Flexible content container with optional imagery, badges and actions',
            status: 'available',
            path: '/examples/cards',
          },
          {
            id: 'spinner',
            name: 'Spinner',
            description: 'Accessible loading indicator with reduced-motion-aware presentation',
            status: 'available',
            path: '/examples/loaders',
          },
          {
            id: 'progress-indicator',
            name: 'ProgressIndicator',
            description: 'Determinate linear, circular and stepped progress presentation',
            status: 'available',
            path: '/examples/loaders',
          },
          {
            id: 'search-input',
            name: 'SearchInput',
            description: 'Searchable catalog input with keyboard-friendly result selection',
            status: 'available',
            path: '/docs/components',
          },
          {
            id: 'copy-button',
            name: 'CopyButton',
            description: 'Clipboard action with immediate copied feedback and an accessible label',
            status: 'available',
            path: '/docs/design-tokens',
          },
          {
            id: 'color-swatch',
            name: 'ColorSwatch',
            description: 'Interactive token swatch with name, value and copy support',
            status: 'available',
            path: '/docs/design-tokens?category=colors',
          },
        ],
      },
      {
        id: 'navigation',
        name: 'Navigation',
        description: 'Components for user navigation',
        components: [
          {
            id: 'tabs',
            name: 'Tabs',
            description: 'Controlled tab interface with keyboard and ARIA tab semantics',
            status: 'available',
            path: '/examples/tabs',
          },
          {
            id: 'drawer',
            name: 'Drawer',
            description:
              'Portal-based dialog panel with focus containment, scroll locking and directional motion',
            status: 'available',
            path: '/examples/drawer',
          },
          {
            id: 'breadcrumbs',
            name: 'Breadcrumbs',
            description: 'Hierarchical navigation breadcrumbs',
            status: 'available',
            path: '/examples/breadcrumb',
          },
          {
            id: 'command-palette',
            name: 'CommandPalette',
            description:
              'Controlled or uncontrolled command dialog with shortcuts, active descendant and disabled items',
            status: 'available',
            path: '/examples/command-palette',
          },
        ],
      },
      {
        id: 'feedback',
        name: 'Feedback',
        description: 'User feedback and status components',
        components: [
          {
            id: 'modals',
            name: 'Modal',
            description:
              'Portal-based modal dialog with focus trapping, focus restoration and keyboard dismissal',
            status: 'available',
            path: '/examples/modals',
          },
          {
            id: 'toasts',
            name: 'Toast',
            description: 'Provider-driven notifications with labeled dismiss controls',
            status: 'available',
            path: '/examples/toast',
          },
        ],
      },
      {
        id: 'examples',
        name: 'Specialized examples',
        description: 'Implemented demonstrations built from the exported components',
        components: [
          {
            id: 'smart-button',
            name: 'SmartButton',
            description:
              'Button extension for intent, criticality and explicit context-derived adaptations',
            status: 'available',
            path: '/examples/experience-demo',
          },
          {
            id: 'confirmation-flow',
            name: 'ConfirmationFlow',
            description: 'Example confirmation composition using the current SmartButton API',
            status: 'available',
            path: '/examples/confirmation-flow',
          },
          {
            id: 'micro-interactions',
            name: 'Micro-interaction demos',
            description: 'Interactive examples of hover, press and feedback motion',
            status: 'available',
            path: '/examples/micro-interactions',
          },
          {
            id: 'page-transitions',
            name: 'Page transition demos',
            description: 'Route motion examples with reduced-motion behavior',
            status: 'available',
            path: '/examples/page-transitions',
          },
        ],
      },
    ],
    []
  );

  const selectedCategoryData = categories.find((cat) => cat.id === selectedCategory);

  // Sidebar items with icons
  const sidebarItems = useMemo(
    () => [
      {
        id: 'ui-basics',
        label: 'Form Controls',
        description: 'Button, input, select and choice controls',
        icon: <CubeIcon width="16" height="16" />,
        count: categories.find((cat) => cat.id === 'ui-basics')?.components.length,
      },
      {
        id: 'display',
        label: 'Display and Status',
        description: 'Cards, loading and progress',
        icon: <SwatchIcon width="16" height="16" />,
        count: categories.find((cat) => cat.id === 'display')?.components.length,
      },
      {
        id: 'navigation',
        label: 'Navigation',
        description: 'Components for user navigation',
        icon: <MapIcon width="16" height="16" />,
        count: categories.find((cat) => cat.id === 'navigation')?.components.length,
      },
      {
        id: 'feedback',
        label: 'Feedback',
        description: 'User feedback and status components',
        icon: <ChatBubbleBottomCenterTextIcon width="16" height="16" />,
        count: categories.find((cat) => cat.id === 'feedback')?.components.length,
      },
      {
        id: 'examples',
        label: 'Specialized Examples',
        description: 'Experience and motion demonstrations',
        icon: <PlayIcon width="16" height="16" />,
        count: categories.find((cat) => cat.id === 'examples')?.components.length,
      },
    ],
    [categories]
  );

  // Searchable data for the search component
  const searchableData = useMemo(() => {
    const allData: SearchableItem[] = [];

    // Add categories
    categories.forEach((cat) => {
      allData.push({
        label: cat.name,
        description: cat.description,
        type: 'category',
        category: cat.id,
      });
    });

    // Add components
    categories.forEach((cat) => {
      cat.components.forEach((component) => {
        allData.push({
          label: component.name,
          name: component.name,
          description: component.description,
          type: 'component',
          category: cat.id,
          status: component.status,
        });
      });
    });

    return allData;
  }, [categories]);

  const handleSearchResultClick = (item: SearchableItem) => {
    if (item.type === 'category') {
      handleCategoryChange(item.category as string);
    } else if (item.type === 'component') {
      const component = categories
        .flatMap((category) => category.components)
        .find((candidate) => candidate.name === item.label);
      if (component) navigate(component.path);
    }
  };

  const getStatusBadge = (status: ComponentItem['status']) => {
    switch (status) {
      case 'available':
        return <span className="status-badge status-badge--available">Free</span>;
      default:
        return null;
    }
  };

  const handleComponentClick = (component: ComponentItem) => {
    navigate(component.path);
  };

  return (
    <div className="design-tokens-page">
      {/* Changed from components-page to design-tokens-page */}
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Components', path: '/docs/components' },
        ]}
        className="components-breadcrumb"
      />

      <Hero
        headline="Component Library"
        description="Browse the exported React components and implemented interactive examples in MUIK Free."
        backgroundColor="brand-light"
        borderRadius="lg"
        size="md"
        showIllustrations={false}
      />

      <div className={`design-tokens-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Enhanced Sidebar with Search */}
        <aside className={`design-tokens-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-header">
            <h3>Categories</h3>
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
                  placeholder="Search components..."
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
                    onClick={() => handleCategoryChange(item.id)}
                    className={`sidebar-nav-item ${selectedCategory === item.id ? 'active' : ''}`}
                    aria-current={selectedCategory === item.id ? 'page' : undefined}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-label">{item.label}</span>
                    <span className="category-count">{item.count}</span>
                  </button>
                ))}
              </nav>
            </>
          )}
        </aside>

        {/* Main Content */}
        <main className="design-tokens-content">
          {selectedCategoryData && (
            <section className="token-section">
              <div className="section-header">
                <h2>{selectedCategoryData.name}</h2>
                <p>{selectedCategoryData.description}</p>
              </div>

              <div className="components-grid">
                {selectedCategoryData.components.map((component) => (
                  <div
                    key={component.id}
                    className="component-card-wrapper"
                    onClick={() => handleComponentClick(component)}
                  >
                    <Card className="component-card">
                      <div className="component-header">
                        <h3>{component.name}</h3>
                        {getStatusBadge(component.status)}
                      </div>
                      <p className="component-description">{component.description}</p>

                      <div className="component-actions">
                        <Button size="sm" variant="primary">
                          View Example
                        </Button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>

            </section>
          )}
        </main>
      </div>

      {/* Component Overview */}
      <section className="component-overview token-section">
        <div className="section-header">
          <h2>Component Philosophy</h2>
          <p>Our design system principles and component approach</p>
        </div>
        <div className="philosophy-grid">
          <Card>
            <h3>
              <SwatchIcon width="20" height="20" />
              Token-Based
            </h3>
            <p>Every component uses design tokens for consistent styling and easy customization.</p>
          </Card>
          <Card>
            <h3>
              <UserGroupIcon width="20" height="20" />
              Accessible
            </h3>
            <p>
              Built with accessibility in mind, including ARIA attributes and keyboard navigation.
            </p>
          </Card>
          <Card>
            <h3>
              <DevicePhoneMobileIcon width="20" height="20" />
              Responsive
            </h3>
            <p>Mobile-first design ensures components work beautifully on all screen sizes.</p>
          </Card>
          <Card>
            <h3>
              <PaintBrushIcon width="20" height="20" />
              Customizable
            </h3>
            <p>Easy to theme and customize using CSS custom properties and SCSS variables.</p>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Components;
