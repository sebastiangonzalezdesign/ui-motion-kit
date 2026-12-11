import axe from 'axe-core';
import { fireEvent, render, screen } from '@testing-library/react';
import { HeartIcon } from '@heroicons/react/24/outline';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Button,
  Checkbox,
  CopyButton,
  IconButton,
  Input,
  Select,
  Toggle,
} from '../components/primitives';
import { Modal, ToastProvider, useToast } from '../components/feedback';
import { CommandPalette, Drawer, TabContent, TabList, Tabs, TabTrigger } from '../components/navigation';
import ThemeToggle from '../app/components/ThemeToggle/ThemeToggle';

const axeRun = (context: Document | Element = document) =>
  axe.run(context, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
    },
  });

const expectAccessible = async (context: Document | Element = document) => {
  const results = await axeRun(context);
  expect(results.violations).toEqual([]);
};

function ToastTrigger() {
  const { success } = useToast();
  return <Button onClick={() => success('Preferences saved')}>Save preferences</Button>;
}

function ErrorToastTrigger() {
  const { error } = useToast();
  return <Button onClick={() => error('Could not save')}>Save failed</Button>;
}

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
});

describe('automated accessibility checks', () => {
  it('has no axe violations for default interactive controls in light and dark themes', async () => {
    render(
      <>
        <Button>Save</Button>
        <IconButton icon={HeartIcon} aria-label="Add to favorites" />
        <Checkbox label="Email notifications" description="Receive product updates" />
        <Toggle label="Compact mode" description="Use a compact layout" />
        <Input label="Email address" type="email" />
        <Select
          label="Plan"
          options={[
            { value: 'free', label: 'Free' },
            { value: 'team', label: 'Team' },
          ]}
        />
        <CopyButton text="--accent-primary" />
        <ThemeToggle />
      </>
    );

    document.documentElement.setAttribute('data-theme', 'light');
    await expectAccessible(document.body);
    document.documentElement.setAttribute('data-theme', 'dark');
    await expectAccessible(document.body);
  });

  it('has no axe violations for disabled and validation states', async () => {
    render(
      <>
        <Button disabled>Unavailable</Button>
        <IconButton icon={HeartIcon} aria-label="Favorite unavailable" disabled />
        <Checkbox label="Required consent" error="Consent is required" disabled />
        <Toggle label="Required feature" disabled />
        <Input label="Email address" error="Enter a valid email address" />
        <Select
          label="Plan"
          options={[{ value: 'free', label: 'Free' }]}
          error="Choose a plan"
        />
      </>
    );

    await expectAccessible(document.body);
  });

  it('has no axe violations for an open named modal', async () => {
    render(
      <Modal
        isOpen
        onClose={vi.fn()}
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
      >
        <h2 id="dialog-title">Confirm changes</h2>
        <p id="dialog-description">Review the changes before continuing.</p>
        <Button>Confirm</Button>
      </Modal>
    );

    await expectAccessible(document.body);
  });

  it('has no axe violations for an open named drawer', async () => {
    render(
      <Drawer
        isOpen
        onClose={vi.fn()}
        title="Navigation"
        aria-describedby="drawer-description"
      >
        <p id="drawer-description">Choose a destination.</p>
        <button>Profile</button>
      </Drawer>
    );

    await expectAccessible(document.body);
  });

  it('has no axe violations for an open command palette', async () => {
    render(
      <CommandPalette
        defaultOpen
        onClose={vi.fn()}
        aria-label="Quick actions"
        commands={[
          {
            id: 'settings',
            title: 'Open settings',
            description: 'Update preferences',
            category: 'Application',
            action: vi.fn(),
          },
          {
            id: 'disabled',
            title: 'Unavailable action',
            category: 'Application',
            action: vi.fn(),
            disabled: true,
          },
        ]}
      />
    );

    await expectAccessible(document.body);
  });

  it('has no axe violations for active and inactive tabs', async () => {
    render(
      <Tabs defaultValue="overview">
        <TabList aria-label="Project sections">
          <TabTrigger value="overview">Overview</TabTrigger>
          <TabTrigger value="details">Details</TabTrigger>
          <TabTrigger value="archive" disabled>
            Archive
          </TabTrigger>
        </TabList>
        <TabContent value="overview">Project overview</TabContent>
        <TabContent value="details">Project details</TabContent>
      </Tabs>
    );

    await expectAccessible(document.body);
    fireEvent.click(screen.getByRole('tab', { name: 'Details' }));
    await expectAccessible(document.body);
  });

  it('has no axe violations for a visible toast', async () => {
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Save preferences' }));
    expect(screen.getByRole('status')).toHaveTextContent('Preferences saved');
    await expectAccessible(document.body);
  });

  it('announces error toasts assertively', async () => {
    render(
      <ToastProvider>
        <ErrorToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Save failed' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Could not save');
    await expectAccessible(document.body);
  });
});

describe('accessibility behavior regressions', () => {
  it('generates stable Input relationships without requiring a caller id', () => {
    render(
      <Input label="Email" hint="Used for account notices" error="Enter a valid email" />
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('id');
    expect(input).toHaveAccessibleDescription('Enter a valid email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email');
  });

  it('preserves Input focus callbacks and names its auxiliary actions', () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(
      <Input
        label="Password"
        type="password"
        clearable
        defaultValue="secret"
        onFocus={onFocus}
        onBlur={onBlur}
      />
    );

    const input = screen.getByLabelText('Password');
    fireEvent.focus(input);
    fireEvent.blur(input);

    expect(onFocus).toHaveBeenCalledOnce();
    expect(onBlur).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Clear Password' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show password' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('clears an uncontrolled Input value while preserving the forwarded ref', () => {
    const inputRef = { current: null as HTMLInputElement | null };
    render(
      <Input
        ref={(element) => {
          inputRef.current = element;
        }}
        label="Search"
        clearable
        defaultValue="motion"
      />
    );

    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('motion');
    fireEvent.click(screen.getByRole('button', { name: 'Clear Search' }));
    expect(inputRef.current).toHaveValue('');
    expect(screen.queryByRole('button', { name: 'Clear Search' })).not.toBeInTheDocument();
  });

  it('connects Tabs to their panels and supports native disabled state', () => {
    render(
      <Tabs defaultValue="overview">
        <TabList aria-label="Sections">
          <TabTrigger value="overview">Overview</TabTrigger>
          <TabTrigger value="archive" disabled>
            Archive
          </TabTrigger>
        </TabList>
        <TabContent value="overview">Overview content</TabContent>
      </Tabs>
    );

    const tab = screen.getByRole('tab', { name: 'Overview' });
    const panel = screen.getByRole('tabpanel', { name: 'Overview' });
    expect(tab.id).toBe(panel.getAttribute('aria-labelledby'));
    expect(tab.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.id).toContain('panel-overview');
    expect(screen.getByRole('tab', { name: 'Archive' })).toBeDisabled();
  });

  it('coordinates the body scroll lock across nested overlays', () => {
    document.body.style.overflow = 'auto';
    const { rerender, unmount } = render(
      <>
        <Modal isOpen onClose={vi.fn()}>
          <button>Modal action</button>
        </Modal>
        <Drawer isOpen onClose={vi.fn()} aria-label="Nested drawer">
          <button>Drawer action</button>
        </Drawer>
      </>
    );

    expect(document.body.style.overflow).toBe('hidden');
    rerender(
      <>
        <Modal isOpen={false} onClose={vi.fn()}>
          <button>Modal action</button>
        </Modal>
        <Drawer isOpen onClose={vi.fn()} aria-label="Nested drawer">
          <button>Drawer action</button>
        </Drawer>
      </>
    );
    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('auto');
    document.body.style.overflow = '';
  });
});
