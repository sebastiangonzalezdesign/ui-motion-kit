import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Drawer } from '../components/navigation';

afterEach(() => {
  vi.mocked(useReducedMotion).mockReturnValue(false);
});

function ControlledDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open drawer</button>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Navigation"
        aria-describedby="drawer-description"
      >
        <p id="drawer-description">Navigation actions</p>
        <button>First action</button>
        <button>Last action</button>
      </Drawer>
    </>
  );
}

describe('Drawer', () => {
  it('does not render while closed and renders while open', () => {
    const { rerender } = render(
      <Drawer isOpen={false} onClose={vi.fn()}>
        Content
      </Drawer>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    rerender(
      <Drawer isOpen onClose={vi.fn()}>
        Content
      </Drawer>
    );

    expect(screen.getByRole('dialog', { name: 'Drawer' })).toBeInTheDocument();
  });

  it('uses title and description as its accessible name and description', () => {
    render(
      <Drawer
        isOpen
        onClose={vi.fn()}
        title="Settings"
        aria-describedby="drawer-description"
      >
        <p id="drawer-description">Update preferences</p>
      </Drawer>
    );

    const drawer = screen.getByRole('dialog', { name: 'Settings' });
    expect(drawer).toHaveAttribute('aria-modal', 'true');
    expect(drawer).toHaveAccessibleDescription('Update preferences');
  });

  it('supports explicit accessible labels', () => {
    render(
      <Drawer isOpen onClose={vi.fn()} aria-label="Account drawer">
        Content
      </Drawer>
    );

    expect(screen.getByRole('dialog', { name: 'Account drawer' })).toBeInTheDocument();
  });

  it('moves focus into the drawer and contains Tab focus', () => {
    render(
      <Drawer isOpen onClose={vi.fn()} title="Actions">
        <button>First action</button>
        <button>Last action</button>
      </Drawer>
    );
    const close = screen.getByRole('button', { name: 'Close drawer' });
    const first = screen.getByRole('button', { name: 'First action' });
    const last = screen.getByRole('button', { name: 'Last action' });

    expect(close).toHaveFocus();

    close.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(last).toHaveFocus();

    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(close).toHaveFocus();
    expect(first).toBeInTheDocument();
  });

  it('dismisses on Escape and honors the dismissal configuration', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Drawer isOpen onClose={onClose}>
        Content
      </Drawer>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();

    rerender(
      <Drawer isOpen onClose={onClose} closeOnEscape={false}>
        Content
      </Drawer>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('dismisses only from a direct backdrop click', () => {
    const onClose = vi.fn();
    render(
      <Drawer isOpen onClose={onClose}>
        <button>Inner action</button>
      </Drawer>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Inner action' }));
    fireEvent.click(screen.getByRole('dialog'));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(document.querySelector('.drawer__backdrop')!);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('preserves close button dismissal when backdrop dismissal is disabled', () => {
    const onClose = vi.fn();
    render(
      <Drawer isOpen onClose={onClose} closeOnBackdropClick={false}>
        Content
      </Drawer>
    );

    fireEvent.click(document.querySelector('.drawer__backdrop')!);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('restores focus after a controlled close', () => {
    render(<ControlledDrawer />);
    const opener = screen.getByRole('button', { name: 'Open drawer' });

    opener.focus();
    fireEvent.click(opener);
    expect(screen.getByRole('button', { name: 'Close drawer' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Close drawer' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('restores the exact previous body overflow value', () => {
    document.body.style.overflow = 'scroll';
    const { rerender } = render(
      <Drawer isOpen={false} onClose={vi.fn()}>
        Content
      </Drawer>
    );

    rerender(
      <Drawer isOpen onClose={vi.fn()}>
        Content
      </Drawer>
    );
    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <Drawer isOpen={false} onClose={vi.fn()}>
        Content
      </Drawer>
    );
    expect(document.body.style.overflow).toBe('scroll');
    document.body.style.overflow = '';
  });

  it('keeps body scroll locked until all drawers close', () => {
    document.body.style.overflow = 'auto';
    const { rerender } = render(
      <>
        <Drawer isOpen onClose={vi.fn()}>
          One
        </Drawer>
        <Drawer isOpen onClose={vi.fn()}>
          Two
        </Drawer>
      </>
    );

    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <>
        <Drawer isOpen={false} onClose={vi.fn()}>
          One
        </Drawer>
        <Drawer isOpen onClose={vi.fn()}>
          Two
        </Drawer>
      </>
    );
    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <>
        <Drawer isOpen={false} onClose={vi.fn()}>
          One
        </Drawer>
        <Drawer isOpen={false} onClose={vi.fn()}>
          Two
        </Drawer>
      </>
    );
    expect(document.body.style.overflow).toBe('auto');
    document.body.style.overflow = '';
  });

  it('restores focus and body overflow when unmounted', () => {
    const opener = document.createElement('button');
    opener.textContent = 'External opener';
    document.body.appendChild(opener);
    opener.focus();
    document.body.style.overflow = 'clip';

    const { unmount } = render(
      <Drawer isOpen onClose={vi.fn()}>
        Content
      </Drawer>
    );

    unmount();

    expect(document.body.style.overflow).toBe('clip');
    expect(opener).toHaveFocus();
    opener.remove();
    document.body.style.overflow = '';
  });

  it('preserves direction, size, positioning, and content classes', () => {
    render(
      <Drawer
        isOpen
        onClose={vi.fn()}
        direction="bottom"
        size="lg"
        className="custom-drawer"
        contentClassName="custom-content"
      >
        <p>Content</p>
      </Drawer>
    );

    const drawer = screen.getByRole('dialog');
    expect(drawer).toHaveClass('drawer--bottom', 'drawer--lg', 'custom-drawer');
    expect(drawer).toHaveStyle({ bottom: '0px', left: '0px', height: '640px' });
    expect(document.querySelector('.drawer__content')).toHaveClass('custom-content');
    expect(document.querySelector('.drawer__drag-indicator')).toHaveClass(
      'drawer__drag-indicator--bottom'
    );
    expect(drawer).toHaveAttribute('data-drag', 'y');
  });

  it('disables spring transitions for reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <Drawer isOpen onClose={vi.fn()}>
        Content
      </Drawer>
    );

    expect(screen.getByRole('dialog')).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-initial', 'false');
    expect(document.querySelector('.drawer__backdrop')).toHaveAttribute(
      'data-initial',
      'false'
    );
  });

  it('preserves controlled callbacks and can disable gestures', () => {
    const onClose = vi.fn();
    render(
      <Drawer isOpen onClose={onClose} enableGestures={false} showCloseButton={false}>
        <button onClick={onClose}>Custom close</button>
      </Drawer>
    );

    expect(document.querySelector('.drawer__drag-indicator')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Custom close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('closes for a drag matching its open direction', () => {
    const onClose = vi.fn();
    render(
      <Drawer isOpen onClose={onClose} direction="right">
        Content
      </Drawer>
    );
    const drawer = screen.getByRole('dialog');

    const dragEnd = createEvent.dragEnd(drawer);
    Object.defineProperty(dragEnd, 'panInfo', {
      value: {
        offset: { x: 125, y: 0 },
        velocity: { x: 0, y: 0 },
      },
    });
    fireEvent(drawer, dragEnd);

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not close for a drag against its open direction', () => {
    const onClose = vi.fn();
    render(
      <Drawer isOpen onClose={onClose} direction="right">
        Content
      </Drawer>
    );

    const drawer = screen.getByRole('dialog');
    const dragEnd = createEvent.dragEnd(drawer);
    Object.defineProperty(dragEnd, 'panInfo', {
      value: {
        offset: { x: -125, y: 0 },
        velocity: { x: 0, y: 0 },
      },
    });
    fireEvent(drawer, dragEnd);

    expect(onClose).not.toHaveBeenCalled();
  });
});
