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
            (
              {
                children,
                transition,
                drag,
                onDragEnd,
                initial,
                animate,
                exit,
                variants,
                whileHover,
                whileTap,
                ...props
              },
              ref
            ) => {
              const domProps = { ...props };
              [
                'dragConstraints',
                'dragElastic',
                'layout',
                'layoutId',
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
                  'data-initial':
                    initial === false
                      ? 'false'
                      : typeof initial === 'string'
                        ? initial
                        : initial
                          ? JSON.stringify(initial)
                          : undefined,
                  'data-animate': animate
                    ? JSON.stringify(
                        typeof animate === 'string'
                          ? animate
                          : animate
                      )
                    : undefined,
                  'data-exit':
                    typeof exit === 'string'
                      ? exit
                      : exit
                        ? JSON.stringify(exit)
                        : undefined,
                  'data-layout':
                    typeof props.layout === 'boolean' ? String(props.layout) : undefined,
                  'data-while-hover': whileHover ? JSON.stringify(whileHover) : undefined,
                  'data-while-tap': whileTap ? JSON.stringify(whileTap) : undefined,
                  'data-transition': transition ? JSON.stringify(transition) : undefined,
                  'data-variants': variants ? JSON.stringify(variants) : undefined,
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
    easeInOut: 'easeInOut',
    useScroll: () => ({ scrollYProgress: 0 }),
    useTransform: () => 0,
    useReducedMotion,
  };
});

const getComputedStyle = window.getComputedStyle;

Object.defineProperty(window, 'getComputedStyle', {
  value: (element: Element, pseudoElement?: string | null) =>
    getComputedStyle.call(window, element, pseudoElement),
});

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  configurable: true,
  value: vi.fn(() => ({
    font: '',
    measureText: (text: string) => ({ width: text.length * 8 }),
  })),
});
