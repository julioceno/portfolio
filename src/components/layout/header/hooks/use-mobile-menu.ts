import { useEffect, useRef, useState } from 'react';

export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia('(min-width: 48rem)');
    const close = () => setIsOpen(false);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      triggerRef.current?.focus();
    };
    const handleOutside = (event: Event) => {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        close();
      }
    };

    desktop.addEventListener('change', close);
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);

    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [isOpen]);

  return {
    isOpen,
    navigationRef,
    triggerRef,
    toggle: () => setIsOpen((open) => !open),
    close: () => {
      if (isOpen) triggerRef.current?.focus();
      setIsOpen(false);
    },
  };
}
