import { fireEvent, render, screen } from '@testing-library/react';
import { compileString } from 'sass';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from '../components/feedback';
import { Drawer } from '../components/navigation';

const compiledLayers = compileString(
  `
    @use 'z-index' as *;
    :root {
      --layer-content: #{z('content')};
      --layer-sticky: #{z('sticky')};
      --layer-navbar: #{z('navbar')};
      --layer-dropdown: #{z('dropdown')};
      --layer-drawer-backdrop: #{z('drawer-backdrop')};
      --layer-drawer: #{z('drawer')};
      --layer-modal-backdrop: #{z('modal-backdrop')};
      --layer-modal: #{z('modal')};
      --layer-command-palette-backdrop: #{z('command-palette-backdrop')};
      --layer-command-palette: #{z('command-palette')};
      --layer-toast: #{z('toast')};
      --layer-tooltip: #{z('tooltip')};
      --layer-skip-link: #{z('skip-link')};
    }
  `,
  { loadPaths: ['src/styles/abstracts'] }
).css;

function getLayer(name: string) {
  const match = compiledLayers.match(new RegExp(`--layer-${name}:\\s*([0-9-]+);`));
  return Number(match?.[1]);
}

function PortalModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open layered modal</button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <button>Modal action</button>
      </Modal>
    </>
  );
}

describe('overlay layer order', () => {
  it('places global layers in their intended order', () => {
    expect(getLayer('content')).toBeLessThan(getLayer('sticky'));
    expect(getLayer('sticky')).toBeLessThan(getLayer('navbar'));
    expect(getLayer('navbar')).toBeLessThan(getLayer('dropdown'));
    expect(getLayer('dropdown')).toBeLessThan(getLayer('drawer-backdrop'));
    expect(getLayer('drawer-backdrop')).toBeLessThan(getLayer('drawer'));
    expect(getLayer('drawer')).toBeLessThan(getLayer('modal-backdrop'));
    expect(getLayer('modal-backdrop')).toBeLessThan(getLayer('modal'));
    expect(getLayer('modal')).toBeLessThan(getLayer('command-palette-backdrop'));
    expect(getLayer('command-palette-backdrop')).toBeLessThan(
      getLayer('command-palette')
    );
    expect(getLayer('command-palette')).toBeLessThan(getLayer('toast'));
    expect(getLayer('toast')).toBeLessThan(getLayer('tooltip'));
    expect(getLayer('tooltip')).toBeLessThan(getLayer('skip-link'));
  });

  it('renders Modal in a body portal and restores focus', () => {
    const { container } = render(<PortalModal />);
    const opener = screen.getByRole('button', { name: 'Open layered modal' });

    opener.focus();
    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog');
    expect(container).not.toContainElement(dialog);
    expect(screen.getByRole('button', { name: 'Modal action' })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it('keeps Drawer focus containment and dismissal behavior after layer alignment', () => {
    const onClose = vi.fn();
    render(
      <Drawer isOpen onClose={onClose} title="Layered drawer">
        <button>Drawer action</button>
      </Drawer>
    );
    const close = screen.getByRole('button', { name: 'Close drawer' });

    expect(close).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });
});
