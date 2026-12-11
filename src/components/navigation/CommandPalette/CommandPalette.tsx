import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPreference } from '../../../utils/motion';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowRightIcon,
  CommandLineIcon,
  HomeIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  CodeBracketIcon,
} from '@heroicons/react/24/outline';
import './CommandPalette.scss';

export interface Command {
  id: string;
  title: string;
  description?: string;
  category: string;
  icon?: React.ReactNode;
  action: () => void;
  keywords?: string[];
  shortcut?: string;
  disabled?: boolean;
}

export interface CommandPaletteProps {
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpen?: () => void;
  onClose: () => void;
  commands?: Command[];
  placeholder?: string;
  maxResults?: number;
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const defaultCommands: Command[] = [
  {
    id: 'home',
    title: 'Go to Home',
    description: 'Navigate to the homepage',
    category: 'Navigation',
    icon: <HomeIcon className="command-icon" />,
    action: () => (window.location.href = '/'),
    keywords: ['home', 'main', 'start'],
    shortcut: '⌘ H',
  },
  {
    id: 'components',
    title: 'View Components',
    description: 'Browse the component library',
    category: 'Navigation',
    icon: <CodeBracketIcon className="command-icon" />,
    action: () => (window.location.href = '/docs/components'),
    keywords: ['components', 'library', 'ui'],
    shortcut: '⌘ C',
  },
  {
    id: 'tokens',
    title: 'Design Tokens',
    description: 'View design system tokens',
    category: 'Navigation',
    icon: <Cog6ToothIcon className="command-icon" />,
    action: () => (window.location.href = '/docs/design-tokens'),
    keywords: ['tokens', 'design', 'system', 'colors'],
    shortcut: '⌘ T',
  },
  {
    id: 'docs',
    title: 'Documentation',
    description: 'Read the documentation',
    category: 'Navigation',
    icon: <DocumentTextIcon className="command-icon" />,
    action: () => (window.location.href = '/docs'),
    keywords: ['docs', 'documentation', 'guide', 'help'],
    shortcut: '⌘ D',
  },
];

// Fuzzy search function
function fuzzySearch(query: string, text: string): number {
  if (!query) return 1;

  const queryLower = query.toLowerCase();
  const textLower = text.toLowerCase();

  // Exact match gets highest score
  if (textLower.includes(queryLower)) {
    return 0.9;
  }

  // Fuzzy matching
  let score = 0;
  let queryIndex = 0;

  for (let i = 0; i < textLower.length && queryIndex < queryLower.length; i++) {
    if (textLower[i] === queryLower[queryIndex]) {
      score += 1;
      queryIndex++;
    }
  }

  return queryIndex === queryLower.length ? score / queryLower.length : 0;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  defaultOpen = false,
  onOpen,
  onClose,
  commands = defaultCommands,
  placeholder = 'Type a command or search...',
  maxResults = 10,
  className = '',
  'aria-label': ariaLabel = 'Command palette',
  'aria-describedby': ariaDescribedBy,
}) => {
  const generatedId = useId();
  const inputId = `${generatedId}-search`;
  const listboxId = `${generatedId}-results`;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotionPreference();
  const isControlled = isOpen !== undefined;
  const open = isOpen ?? uncontrolledOpen;
  const onCloseRef = useRef(onClose);
  const onOpenRef = useRef(onOpen);

  useEffect(() => {
    onCloseRef.current = onClose;
    onOpenRef.current = onOpen;
  }, [onClose, onOpen]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands.slice(0, maxResults);

    return commands
      .map((command) => {
        const titleScore = fuzzySearch(query, command.title);
        const descScore = command.description ? fuzzySearch(query, command.description) : 0;
        const keywordScore = command.keywords
          ? Math.max(...command.keywords.map((k) => fuzzySearch(query, k)))
          : 0;

        const score = Math.max(titleScore, descScore, keywordScore);

        return { command, score };
      })
      .filter(({ score }) => score > 0.1)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults)
      .map(({ command }) => command);
  }, [query, commands, maxResults]);

  const requestOpen = () => {
    if (!isControlled) {
      setUncontrolledOpen(true);
    }
    onOpenRef.current?.();
  };

  const requestClose = () => {
    if (!isControlled) {
      setUncontrolledOpen(false);
    }
    onCloseRef.current();
  };

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery('');
    inputRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(filteredCommands.findIndex((command) => !command.disabled));
  }, [filteredCommands]);

  const selectCommand = (index: number) => {
    const command = filteredCommands[index];
    if (!command || command.disabled) return;

    command.action();
    requestClose();
  };

  const moveSelection = (direction: 1 | -1) => {
    if (filteredCommands.length === 0) return;

    let nextIndex = selectedIndex;
    for (let attempts = 0; attempts < filteredCommands.length; attempts += 1) {
      nextIndex = (nextIndex + direction + filteredCommands.length) % filteredCommands.length;
      if (!filteredCommands[nextIndex].disabled) {
        setSelectedIndex(nextIndex);
        return;
      }
    }
  };

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'p')) {
        e.preventDefault();
        if (!open) requestOpen();
        return;
      }

      if (!open) return;

      if (e.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusableElements = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"])'
            + ', [tabindex="0"]'
          )
        );
        if (focusableElements.length === 0) {
          e.preventDefault();
          dialog.focus();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;
        if (e.shiftKey && (activeElement === firstElement || !dialog.contains(activeElement))) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && (activeElement === lastElement || !dialog.contains(activeElement))) {
          e.preventDefault();
          firstElement.focus();
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
        return;
      }

      const keyboardTarget = e.target === inputRef.current || e.target === listRef.current;
      if (!keyboardTarget) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          moveSelection(1);
          break;
        case 'ArrowUp':
          e.preventDefault();
          moveSelection(-1);
          break;
        case 'Enter':
          e.preventDefault();
          selectCommand(selectedIndex);
          break;
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  });

  useEffect(() => {
    const selectedElement = listRef.current?.querySelector<HTMLElement>(
      `[data-command-index="${selectedIndex}"]`
    );
    selectedElement?.scrollIntoView?.({ block: 'nearest' });
  }, [selectedIndex]);

  if (!open) return null;

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
      y: -20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: shouldReduceMotion ? ('tween' as const) : ('spring' as const),
        duration: shouldReduceMotion ? 0 : 0.3,
        bounce: 0.2,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: -20,
      transition: { duration: shouldReduceMotion ? 0 : 0.2 },
    },
  };

  // Group commands by category
  const groupedCommands = filteredCommands.reduce(
    (groups, command, index) => {
      const category = command.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push({ command, index });
      return groups;
    },
    {} as Record<string, Array<{ command: Command; index: number }>>
  );

  return createPortal(
    <AnimatePresence>
      <motion.div
        className={`command-palette-backdrop ${className}`}
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        transition={shouldReduceMotion ? { duration: 0 } : undefined}
        onClick={(event) => {
          if (event.target === event.currentTarget) requestClose();
        }}
      >
        <motion.div
          ref={dialogRef}
          className="command-palette"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          tabIndex={-1}
          variants={modalVariants}
          transition={shouldReduceMotion ? { duration: 0 } : undefined}
        >
          {/* Header with search input */}
          <div className="command-palette__header">
            <div className="command-palette__search">
              <MagnifyingGlassIcon className="search-icon" />
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className="search-input"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                role="combobox"
                aria-label={placeholder}
                aria-expanded="true"
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={
                  filteredCommands[selectedIndex]
                    ? `${generatedId}-option-${selectedIndex}`
                    : undefined
                }
              />
              <button
                onClick={requestClose}
                className="close-button"
                aria-label="Close command palette"
              >
                <XMarkIcon />
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="command-palette__content">
            {filteredCommands.length > 0 ? (
              <div
                ref={listRef}
                className="command-list"
                id={listboxId}
                role="listbox"
                aria-label="Command results"
                tabIndex={0}
                aria-activedescendant={
                  filteredCommands[selectedIndex]
                    ? `${generatedId}-option-${selectedIndex}`
                    : undefined
                }
              >
                {Object.entries(groupedCommands).map(([category, commands]) => (
                  <div key={category} className="command-group" role="group" aria-label={category}>
                    <div className="command-group__header" role="presentation">
                      {category}
                    </div>
                    {commands.map(({ command, index }) => (
                      <button
                        key={command.id}
                        id={`${generatedId}-option-${index}`}
                        role="option"
                        aria-selected={selectedIndex === index}
                        aria-disabled={command.disabled || undefined}
                        disabled={command.disabled}
                        tabIndex={-1}
                        data-command-index={index}
                        className={`command-item ${
                          selectedIndex === index ? 'command-item--selected' : ''
                        }`}
                        onClick={() => {
                          selectCommand(index);
                        }}
                        onMouseEnter={() => {
                          if (!command.disabled) setSelectedIndex(index);
                        }}
                      >
                        <div className="command-item__content">
                          <div className="command-item__main">
                            {command.icon && (
                              <div className="command-item__icon">{command.icon}</div>
                            )}
                            <div className="command-item__text">
                              <div className="command-item__title">{command.title}</div>
                              {command.description && (
                                <div className="command-item__description">
                                  {command.description}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="command-item__meta">
                            {command.shortcut && (
                              <div className="command-item__shortcut">{command.shortcut}</div>
                            )}
                            <ArrowRightIcon className="command-item__arrow" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="command-palette__empty">
                <CommandLineIcon className="empty-icon" />
                <div className="empty-text">
                  {query ? `No commands found for "${query}"` : 'No commands available'}
                </div>
                <div className="empty-hint">Try searching for something else</div>
              </div>
            )}
          </div>

          {/* Footer with hints */}
          <div className="command-palette__footer">
            <div className="keyboard-hints">
              <span className="hint">
                <kbd>↑↓</kbd> Navigate
              </span>
              <span className="hint">
                <kbd>↵</kbd> Select
              </span>
              <span className="hint">
                <kbd>ESC</kbd> Close
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

export default CommandPalette;
