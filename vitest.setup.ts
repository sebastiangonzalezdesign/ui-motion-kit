import '@testing-library/jest-dom';

// Mock framer-motion to render children directly for stable tests
import { vi } from 'vitest';
import React from 'react';

type MotionProps = React.PropsWithChildren<Record<string, unknown>>;

vi.mock('framer-motion', () => {
  const useReducedMotion = vi.fn(() => false);
  const motionComponents = new Map<string, React.ForwardRefExoticComponent<MotionProps>>();

  return {
    motion: new Proxy(
      {} as Record<string, unknown>,
      {
        get: (_target, element) => {
          const elementName = String(element);
          const existingComponent = motionComponents.get(elementName);

          if (existingComponent) return existingComponent;

          const MotionComponent = React.forwardRef<HTMLElement, MotionProps>(
            ({ children, transition, drag, onDragEnd, ...props }, ref) => {
              const domProps = { ...props };
              [
                'dragConstraints',
                'dragElastic',
                'animate',
                'exit',
                'initial',
                'layout',
                'variants',
                'whileFocus',
                'whileHover',
                'whileInView',
                'whileTap',
              ].forEach((propName) => {
                delete domProps[propName];
              });

              return React.createElement(
                elementName,
                {
                  ...domProps,
                  ref,
                  'data-drag': drag || undefined,
                  'data-drag-end': onDragEnd ? 'configured' : undefined,
                  'data-transition': transition ? JSON.stringify(transition) : undefined,
                  onDragEnd: onDragEnd
                    ? (event: React.DragEvent<HTMLElement>) =>
                        onDragEnd(event, (
                          event.nativeEvent as DragEvent & {
                            panInfo: {
                              offset: { x: number; y: number };
                              velocity: { x: number; y: number };
                            };
                          }
                        ).panInfo)
                    : undefined,
                },
                children
              );
            }
          );
          MotionComponent.displayName = `MotionMock(${elementName})`;
          motionComponents.set(elementName, MotionComponent);

          return MotionComponent;
        },
      } as ProxyHandler<Record<string, unknown>>
    ),
    AnimatePresence: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('div', null, children),
    useReducedMotion,
  };
});

const getComputedStyle = window.getComputedStyle;

Object.defineProperty(window, 'getComputedStyle', {
  value: (element: Element, pseudoElement?: string | null) =>
    getComputedStyle.call(window, element, pseudoElement),
});
