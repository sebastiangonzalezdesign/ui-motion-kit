import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useReducedMotionPreference } from '../../../utils/motion';
import './Drawer.scss';

export type DrawerDirection = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  direction?: DrawerDirection;
  size?: DrawerSize;
  children: React.ReactNode;
  title?: string;
  showCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
  backdropClassName?: string;
  contentClassName?: string;
  enableGestures?: boolean;
  preventBodyScroll?: boolean;
  style?: React.CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

const sizeMap: Record<DrawerSize, string> = {
  sm: '320px',
  md: '480px',
  lg: '640px',
  xl: '768px',
  full: '100%',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',');

let scrollLockCount = 0;
let overflowBeforeScrollLock = '';

const acquireBodyScrollLock = () => {
  if (scrollLockCount === 0) {
    overflowBeforeScrollLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  scrollLockCount += 1;
  return () => {
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.body.style.overflow = overflowBeforeScrollLock;
    }
  };
};

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  direction = 'right',
  size = 'md',
  children,
  title,
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className = '',
  backdropClassName = '',
  contentClassName = '',
  enableGestures = true,
  preventBodyScroll = true,
  style,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const generatedId = useId();
  const titleId = `${generatedId}-title`;
  const shouldReduceMotion = useReducedMotionPreference();
  const labelledBy =
    ariaLabelledBy || (title ? titleId : undefined);
  const accessibleLabel = labelledBy ? undefined : (ariaLabel ?? 'Drawer');
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen || !preventBodyScroll) return;

    return acquireBodyScrollLock();
  }, [isOpen, preventBodyScroll]);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const drawer = drawerRef.current;
    const initialTarget =
      drawer?.querySelector<HTMLElement>('[autofocus]') ||
      drawer?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ||
      drawer;
    initialTarget?.focus();

    return () => {
      previouslyFocusedRef.current?.focus();
      previouslyFocusedRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const drawer = drawerRef.current;
      if (!drawer) return;

      if (event.key === 'Escape' && closeOnEscape) {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => !element.hasAttribute('hidden'));

      if (focusableElements.length === 0) {
        event.preventDefault();
        drawer.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === firstElement || !drawer.contains(activeElement)) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (activeElement === lastElement || !drawer.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeOnEscape, isOpen]);

  const getDrawerVariants = () => {
    const sizeValue = sizeMap[size];

    switch (direction) {
      case 'left':
        return {
          hidden: { x: `-${sizeValue}` },
          visible: { x: 0 },
          exit: { x: `-${sizeValue}` },
        };
      case 'right':
        return {
          hidden: { x: sizeValue },
          visible: { x: 0 },
          exit: { x: sizeValue },
        };
      case 'top':
        return {
          hidden: { y: `-${sizeValue}` },
          visible: { y: 0 },
          exit: { y: `-${sizeValue}` },
        };
      case 'bottom':
        return {
          hidden: { y: sizeValue },
          visible: { y: 0 },
          exit: { y: sizeValue },
        };
      default:
        return {
          hidden: { x: sizeValue },
          visible: { x: 0 },
          exit: { x: sizeValue },
        };
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        type: 'spring' as const,
        damping: 30,
        stiffness: 300,
      };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!enableGestures) return;

    const threshold = 100;
    const velocity = Math.abs(info.velocity.x || info.velocity.y);
    const distance = Math.abs(info.offset.x || info.offset.y);

    // Determine if we should close based on drag distance and velocity
    const shouldClose = distance > threshold || velocity > 500;

    if (shouldClose) {
      // Check if drag direction matches drawer direction
      const dragDirection =
        info.offset.x > 0
          ? 'right'
          : info.offset.x < 0
            ? 'left'
            : info.offset.y > 0
              ? 'bottom'
              : 'top';

      const shouldCloseBasedOnDirection =
        (direction === 'left' && dragDirection === 'left') ||
        (direction === 'right' && dragDirection === 'right') ||
        (direction === 'top' && dragDirection === 'top') ||
        (direction === 'bottom' && dragDirection === 'bottom');

      if (shouldCloseBasedOnDirection) {
        onClose();
      }
    }
  };

  const getDrawerStyle = () => {
    const style: React.CSSProperties = {};

    switch (direction) {
      case 'left':
      case 'right':
        style.height = '100%';
        style.width = size === 'full' ? '100%' : sizeMap[size];
        style.maxWidth = '100vw';
        break;
      case 'top':
      case 'bottom':
        style.width = '100%';
        style.height = size === 'full' ? '100%' : sizeMap[size];
        style.maxHeight = '100vh';
        break;
    }

    return style;
  };

  const getDrawerPosition = () => {
    switch (direction) {
      case 'left':
        return { top: 0, left: 0 };
      case 'right':
        return { top: 0, right: 0 };
      case 'top':
        return { top: 0, left: 0 };
      case 'bottom':
        return { bottom: 0, left: 0 };
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        className={`drawer__backdrop ${backdropClassName}`}
        variants={backdropVariants}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        exit="exit"
        transition={transition}
        onClick={(event) => {
          if (closeOnBackdropClick && event.target === event.currentTarget) {
            onCloseRef.current();
          }
        }}
      >
        <motion.div
          ref={drawerRef}
          className={`drawer drawer--${direction} drawer--${size} ${className}`}
          style={{ ...getDrawerStyle(), ...getDrawerPosition(), ...style }}
          variants={getDrawerVariants()}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          exit="exit"
          transition={transition}
          drag={
            enableGestures ? (direction === 'left' || direction === 'right' ? 'x' : 'y') : false
          }
          dragConstraints={{
            left: direction === 'right' ? 0 : undefined,
            right: direction === 'left' ? 0 : undefined,
            top: direction === 'bottom' ? 0 : undefined,
            bottom: direction === 'top' ? 0 : undefined,
          }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          role="dialog"
          aria-modal="true"
          aria-label={accessibleLabel}
          aria-labelledby={labelledBy}
          aria-describedby={ariaDescribedBy}
          tabIndex={-1}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="drawer__header">
              {title && (
                <h2 className="drawer__title" id={titleId}>
                  {title}
                </h2>
              )}
              {showCloseButton && (
                <button
                  className="drawer__close-button"
                  onClick={onClose}
                  aria-label="Close drawer"
                >
                  <XMarkIcon />
                </button>
              )}
            </div>
          )}

          {/* Content */}
          <div className={`drawer__content ${contentClassName}`.trim()}>{children}</div>

          {/* Drag indicator */}
          {enableGestures && (
            <div className={`drawer__drag-indicator drawer__drag-indicator--${direction}`}>
              <div className="drag-handle" />
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

export default Drawer;
