import { fireEvent, render, screen } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Modal } from '../components/feedback';

function ControlledModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open modal</button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Modal title</h2>
        <button>Confirm</button>
      </Modal>
    </>
  );
}

describe('Modal', () => {
  afterEach(() => {
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it('does not render when closed', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()}>
        <p>Modal content</p>
      </Modal>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders with dialog semantics and a default accessible name', () => {
    render(
      <Modal isOpen onClose={vi.fn()}>
        <p>Modal content</p>
      </Modal>
    );

    const dialog = screen.getByRole('dialog', { name: 'Modal dialog' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('tabindex', '-1');
  });

  it('supports aria-labelledby and aria-describedby', () => {
    render(
      <Modal
        isOpen
        onClose={vi.fn()}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <h2 id="modal-title">Named modal</h2>
        <p id="modal-description">Details for this dialog</p>
      </Modal>
    );

    const dialog = screen.getByRole('dialog', { name: 'Named modal' });
    expect(dialog).toHaveAccessibleDescription('Details for this dialog');
    expect(dialog).not.toHaveAttribute('aria-label');
  });

  it('moves initial focus into the first interactive element', () => {
    render(
      <Modal isOpen onClose={vi.fn()}>
        <button>First action</button>
        <button>Second action</button>
      </Modal>
    );

    expect(screen.getByRole('button', { name: 'First action' })).toHaveFocus();
  });

  it('uses the close button as a focus target for informational content', () => {
    render(
      <Modal isOpen onClose={vi.fn()}>
        <p>Informational content</p>
      </Modal>
    );

    expect(screen.getByRole('button', { name: 'Close modal' })).toHaveFocus();
  });

  it('contains Tab and Shift+Tab focus within the dialog', () => {
    render(
      <Modal isOpen onClose={vi.fn()}>
        <button>First action</button>
        <button>Last action</button>
      </Modal>
    );
    const first = screen.getByRole('button', { name: 'First action' });
    const last = screen.getByRole('button', { name: 'Last action' });
    const close = screen.getByRole('button', { name: 'Close modal' });

    close.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(first).toHaveFocus();

    first.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(close).toHaveFocus();

    close.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(first).toHaveFocus();

    first.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(close).toHaveFocus();

    expect(last).toBeInTheDocument();
  });

  it('dismisses on Escape and reports the callback', () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose}>
        <p>Modal content</p>
      </Modal>
    );

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('dismisses only from a direct backdrop click', () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose}>
        <button>Inner action</button>
      </Modal>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Inner action' }));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('dialog'));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(document.querySelector('.modal-overlay')!);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('restores focus after the controlled modal closes', () => {
    render(<ControlledModal />);
    const opener = screen.getByRole('button', { name: 'Open modal' });

    opener.focus();
    fireEvent.click(opener);
    expect(screen.getByRole('button', { name: 'Confirm' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('does not dismiss when Escape and backdrop dismissal are disabled', () => {
    const onClose = vi.fn();
    render(
      <Modal
        isOpen
        onClose={onClose}
        closeOnEscape={false}
        closeOnBackdropClick={false}
      >
        <p>Persistent modal</p>
      </Modal>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.click(document.querySelector('.modal-overlay')!);
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('restores body overflow and focus when unmounted', () => {
    const opener = document.createElement('button');
    opener.textContent = 'External opener';
    document.body.appendChild(opener);
    opener.focus();
    document.body.style.overflow = 'scroll';

    const { unmount } = render(
      <Modal isOpen onClose={vi.fn()}>
        <button>Action</button>
      </Modal>
    );

    expect(document.body.style.overflow).toBe('hidden');
    unmount();

    expect(document.body.style.overflow).toBe('scroll');
    expect(opener).toHaveFocus();
    opener.remove();
    document.body.style.overflow = '';
  });

  it('removes entrance and exit travel for reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(
      <Modal isOpen onClose={vi.fn()}>
        <button>Immediate action</button>
      </Modal>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('data-initial', 'false');
    expect(dialog).toHaveAttribute(
      'data-transition',
      JSON.stringify({ duration: 0 })
    );
    expect(dialog).toHaveAttribute(
      'data-exit',
      JSON.stringify({ y: 0, opacity: 0 })
    );
    expect(screen.getByRole('button', { name: 'Immediate action' })).toHaveFocus();
  });
});
