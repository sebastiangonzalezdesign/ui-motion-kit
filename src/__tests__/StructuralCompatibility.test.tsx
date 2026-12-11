import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import CanonicalBreadcrumb, {
  Breadcrumb as NamedCanonicalBreadcrumb,
} from '../components/navigation/Breadcrumb/Breadcrumb';
import LegacyBreadcrumb from '../components/primitives/Breadcrumb/Breadcrumb';
import CanonicalSmartButton, {
  ConfirmationFlow,
  NavigationButton,
  PrimaryActionButton,
  SmartButton as NamedCanonicalSmartButton,
} from '../components/primitives/SmartButton/SmartButton';
import LegacySmartButton, {
  SmartButton as NamedLegacySmartButton,
} from '../components/SmartButton/SmartButton';
import CanonicalModal, {
  Modal as NamedCanonicalModal,
} from '../components/feedback/Modal/Modal';
import LegacyModal, { Modal as NamedLegacyModal } from '../components/feedback/Modal';
import type { BreadcrumbItem } from '../components/navigation/Breadcrumb/Breadcrumb';
import type { BreadcrumbItem as LegacyBreadcrumbItem } from '../components/primitives/Breadcrumb/Breadcrumb';
import type { SmartButtonProps } from '../components/primitives/SmartButton/SmartButton';
import type { SmartButtonProps as LegacySmartButtonProps } from '../components/SmartButton/SmartButton';
import type { ModalProps } from '../components/feedback/Modal/Modal';
import type { ModalProps as LegacyModalProps } from '../components/feedback/Modal';
import type {
  ButtonProps,
  CheckboxProps,
  InputProps,
  SelectOption,
  SelectProps,
  SmartButtonProps as PublicSmartButtonProps,
  ToggleProps,
} from '../components/primitives';

describe('structural compatibility exports', () => {
  it('uses canonical and legacy Breadcrumb imports with path and href precedence', () => {
    render(
      <MemoryRouter>
        <>
          <CanonicalBreadcrumb
            items={[
              { label: 'Path home', path: '/path-home', href: '/href-home' },
              { label: 'Current path', path: '/current', current: true },
            ]}
          />
          <LegacyBreadcrumb
            items={[
              { label: 'Legacy href', href: '/legacy' },
              { label: 'Legacy current', href: '/legacy-current', current: true },
            ]}
          />
        </>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /Path home/ })).toHaveAttribute('href', '/path-home');
    expect(screen.getByText('Current path')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /Legacy href/ })).toHaveAttribute(
      'href',
      '/legacy'
    );
    expect(screen.getByText('Legacy current')).toHaveAttribute('aria-current', 'page');
    expect(CanonicalBreadcrumb).toBe(LegacyBreadcrumb);
  });

  it('exports canonical Breadcrumb types and named component through both paths', () => {
    const canonicalItem: BreadcrumbItem = { label: 'Canonical', path: '/' };
    const legacyItem: LegacyBreadcrumbItem = { label: 'Legacy', href: '/', current: true };

    expect(canonicalItem.path).toBe('/');
    expect(legacyItem.href).toBe('/');
    expect(NamedCanonicalBreadcrumb).toBe(CanonicalBreadcrumb);
  });

  it('preserves SmartButton default, named, companion, and type exports', () => {
    const canonicalProps: SmartButtonProps = { children: 'Canonical' };
    const legacyProps: LegacySmartButtonProps = canonicalProps;

    expect(CanonicalSmartButton).toBe(NamedCanonicalSmartButton);
    expect(LegacySmartButton).toBe(NamedLegacySmartButton);
    expect(LegacySmartButton).toBe(CanonicalSmartButton);
    expect(PrimaryActionButton).toBeDefined();
    expect(NavigationButton).toBeDefined();
    expect(ConfirmationFlow).toBeDefined();
    expect(legacyProps).toBe(canonicalProps);
  });

  it('preserves Modal default, named, legacy, and type exports', () => {
    const props: ModalProps = {
      isOpen: false,
      onClose: () => undefined,
      children: 'Modal',
    };
    const legacyProps: LegacyModalProps = props;

    expect(CanonicalModal).toBe(NamedCanonicalModal);
    expect(LegacyModal).toBe(NamedLegacyModal);
    expect(LegacyModal).toBe(CanonicalModal);
    expect(legacyProps).toBe(props);
  });

  it('exports the core primitive prop types from the public barrel', () => {
    const option: SelectOption = { value: 'free', label: 'Free' };
    const buttonProps: ButtonProps = { children: 'Save' };
    const checkboxProps: CheckboxProps = { label: 'Accept' };
    const inputProps: InputProps = { label: 'Email' };
    const selectProps: SelectProps = { label: 'Plan', options: [option] };
    const toggleProps: ToggleProps = { label: 'Enabled' };
    const smartButtonProps: PublicSmartButtonProps = { children: 'Continue' };

    expect([
      buttonProps,
      checkboxProps,
      inputProps,
      selectProps,
      toggleProps,
      smartButtonProps,
    ]).toHaveLength(6);
  });
});
