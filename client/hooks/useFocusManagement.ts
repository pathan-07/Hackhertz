import { useEffect, useRef, useCallback } from 'react';
import { focusManager } from '../utils/accessibility';

interface UseFocusManagementOptions {
  trapFocus?: boolean;
  restoreFocus?: boolean;
  skipLinks?: Array<{ targetId: string; text: string }>;
  autoFocus?: boolean;
}

export const useFocusManagement = (
  isActive: boolean = true,
  options: UseFocusManagementOptions = {}
) => {
  const containerRef = useRef<HTMLElement>(null);
  const restoreFocusRef = useRef<(() => void) | null>(null);
  const focusTrapCleanupRef = useRef<(() => void) | null>(null);

  const {
    trapFocus = false,
    restoreFocus = false,
    skipLinks = [],
    autoFocus = false
  } = options;

  // Create skip links
  useEffect(() => {
    if (!isActive || skipLinks.length === 0) return;

    const skipLinkElements: HTMLElement[] = [];

    skipLinks.forEach(({ targetId, text }) => {
      const skipLink = focusManager.createSkipLink(targetId, text);
      document.body.insertBefore(skipLink, document.body.firstChild);
      skipLinkElements.push(skipLink);
    });

    return () => {
      skipLinkElements.forEach(element => {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
    };
  }, [isActive, skipLinks]);

  // Handle focus restoration
  useEffect(() => {
    if (!isActive || !restoreFocus) return;

    restoreFocusRef.current = focusManager.saveFocus();

    return () => {
      if (restoreFocusRef.current) {
        restoreFocusRef.current();
        restoreFocusRef.current = null;
      }
    };
  }, [isActive, restoreFocus]);

  // Handle focus trapping
  useEffect(() => {
    if (!isActive || !trapFocus || !containerRef.current) return;

    focusTrapCleanupRef.current = focusManager.createFocusTrap(containerRef.current);

    return () => {
      if (focusTrapCleanupRef.current) {
        focusTrapCleanupRef.current();
        focusTrapCleanupRef.current = null;
      }
    };
  }, [isActive, trapFocus]);

  // Handle auto focus
  useEffect(() => {
    if (!isActive || !autoFocus || !containerRef.current) return;

    const focusableElement = containerRef.current.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement;

    if (focusableElement) {
      // Use setTimeout to ensure the element is rendered
      setTimeout(() => {
        focusableElement.focus();
      }, 0);
    }
  }, [isActive, autoFocus]);

  // Keyboard event handler
  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    // Handle common keyboard shortcuts
    switch (event.key) {
      case 'Escape':
        if (trapFocus && focusTrapCleanupRef.current) {
          // Find and trigger close button
          const closeButton = containerRef.current?.querySelector('[data-close]') as HTMLElement;
          if (closeButton) {
            closeButton.click();
          }
        }
        break;
      
      case 'Tab':
        // Tab handling is managed by the focus trap
        break;
      
      default:
        break;
    }
  }, [trapFocus]);

  // Focus utilities
  const focusFirst = useCallback(() => {
    if (!containerRef.current) return;

    const firstFocusable = containerRef.current.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement;

    if (firstFocusable) {
      firstFocusable.focus();
    }
  }, []);

  const focusLast = useCallback(() => {
    if (!containerRef.current) return;

    const focusableElements = containerRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (lastFocusable) {
      lastFocusable.focus();
    }
  }, []);

  const moveFocus = useCallback((direction: 'next' | 'previous') => {
    if (!containerRef.current) return;

    const focusableElements = Array.from(
      containerRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ) as HTMLElement[];

    const currentIndex = focusableElements.indexOf(document.activeElement as HTMLElement);
    
    if (currentIndex === -1) return;

    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % focusableElements.length;
    } else {
      nextIndex = currentIndex === 0 ? focusableElements.length - 1 : currentIndex - 1;
    }

    focusableElements[nextIndex].focus();
  }, []);

  return {
    containerRef,
    handleKeyDown,
    focusFirst,
    focusLast,
    moveFocus
  };
};

// Hook for managing focus indicators
export const useFocusIndicator = () => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleFocus = () => {
      element.setAttribute('data-focus-visible', 'true');
    };

    const handleBlur = () => {
      element.removeAttribute('data-focus-visible');
    };

    const handleMouseDown = () => {
      element.setAttribute('data-mouse-focus', 'true');
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        element.removeAttribute('data-mouse-focus');
      }
    };

    element.addEventListener('focus', handleFocus);
    element.addEventListener('blur', handleBlur);
    element.addEventListener('mousedown', handleMouseDown);
    element.addEventListener('keydown', handleKeyDown);

    return () => {
      element.removeEventListener('focus', handleFocus);
      element.removeEventListener('blur', handleBlur);
      element.removeEventListener('mousedown', handleMouseDown);
      element.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return elementRef;
};

// Hook for managing ARIA announcements
export const useAriaAnnouncements = () => {
  const announce = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    announcer.textContent = message;
    
    document.body.appendChild(announcer);
    
    setTimeout(() => {
      if (document.body.contains(announcer)) {
        document.body.removeChild(announcer);
      }
    }, 1000);
  }, []);

  const announceLoading = useCallback((isLoading: boolean, context: string = 'content') => {
    if (isLoading) {
      announce(`Loading ${context}, please wait`, 'assertive');
    } else {
      announce(`${context} loaded successfully`, 'polite');
    }
  }, [announce]);

  const announceError = useCallback((error: string) => {
    announce(`Error: ${error}`, 'assertive');
  }, [announce]);

  const announceSuccess = useCallback((message: string) => {
    announce(`Success: ${message}`, 'polite');
  }, [announce]);

  return {
    announce,
    announceLoading,
    announceError,
    announceSuccess
  };
};