import { useState, useCallback } from 'react';
import type { Command } from './CommandPalette';

// Hook for using the command palette
export const useCommandPalette = (commands?: Command[]) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return {
    isOpen,
    open,
    close,
    toggle,
    commands,
  };
};
