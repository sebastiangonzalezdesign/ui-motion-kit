import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SmartButton from '../components/primitives/SmartButton/SmartButton';

vi.mock('../utils/experience-context', () => ({
  useSmartComponent: () => ({
    adaptiveProps: {
      motion: 'reduced',
      showHints: true,
      simplified: true,
      layout: 'spacious',
    },
    trackUsage: vi.fn(),
    context: {},
  }),
}));

describe('SmartButton', () => {
  it('does not forward internal adaptive metadata to the DOM', () => {
    render(<SmartButton>Continue</SmartButton>);
    const button = screen.getByRole('button', { name: 'Continue' });

    expect(button).not.toHaveAttribute('motion');
    expect(button).not.toHaveAttribute('showHints');
    expect(button).not.toHaveAttribute('simplified');
    expect(button).not.toHaveAttribute('layout');
  });
});
