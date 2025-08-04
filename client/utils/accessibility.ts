/**
 * Accessibility and Performance Optimization Utilities
 * Implements WCAG 2.1 AA compliance and performance best practices
 */

// Color contrast ratio calculation utilities
export const calculateContrastRatio = (color1: string, color2: string): number => {
  const getLuminance = (color: string): number => {
    // Convert hex to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;

    // Calculate relative luminance
    const sRGB = [r, g, b].map(c => {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
  };

  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
};

// WCAG compliance checker
export const checkWCAGCompliance = (foreground: string, background: string): {
  ratio: number;
  aaLarge: boolean;
  aa: boolean;
  aaaLarge: boolean;
  aaa: boolean;
} => {
  const ratio = calculateContrastRatio(foreground, background);
  
  return {
    ratio,
    aaLarge: ratio >= 3,    // WCAG AA for large text (18pt+ or 14pt+ bold)
    aa: ratio >= 4.5,       // WCAG AA for normal text
    aaaLarge: ratio >= 4.5, // WCAG AAA for large text
    aaa: ratio >= 7         // WCAG AAA for normal text
  };
};

// Cyberpunk color palette with accessibility information
export const cyberpunkColors = {
  space: '#0a0118',
  dark: '#1a0b2e',
  medium: '#2d1b69',
  royal: '#4c1d95',
  cyan: '#00ffff',
  magenta: '#ff00ff',
  blue: '#0080ff',
  green: '#00ff41',
  soft: '#c026d3',
  deep: '#a21caf',
  ghost: '#f8fafc',
  muted: '#94a3b8'
};

// Pre-calculated contrast ratios for cyberpunk theme
export const contrastRatios = {
  // Text on dark backgrounds
  ghostOnSpace: checkWCAGCompliance(cyberpunkColors.ghost, cyberpunkColors.space),
  ghostOnDark: checkWCAGCompliance(cyberpunkColors.ghost, cyberpunkColors.dark),
  ghostOnMedium: checkWCAGCompliance(cyberpunkColors.ghost, cyberpunkColors.medium),
  
  // Neon colors on dark backgrounds
  cyanOnSpace: checkWCAGCompliance(cyberpunkColors.cyan, cyberpunkColors.space),
  cyanOnDark: checkWCAGCompliance(cyberpunkColors.cyan, cyberpunkColors.dark),
  magentaOnSpace: checkWCAGCompliance(cyberpunkColors.magenta, cyberpunkColors.space),
  magentaOnDark: checkWCAGCompliance(cyberpunkColors.magenta, cyberpunkColors.dark),
  blueOnSpace: checkWCAGCompliance(cyberpunkColors.blue, cyberpunkColors.space),
  blueOnDark: checkWCAGCompliance(cyberpunkColors.blue, cyberpunkColors.dark),
  greenOnSpace: checkWCAGCompliance(cyberpunkColors.green, cyberpunkColors.space),
  greenOnDark: checkWCAGCompliance(cyberpunkColors.green, cyberpunkColors.dark),
  
  // Muted text
  mutedOnSpace: checkWCAGCompliance(cyberpunkColors.muted, cyberpunkColors.space),
  mutedOnDark: checkWCAGCompliance(cyberpunkColors.muted, cyberpunkColors.dark)
};

// Performance monitoring utilities
export const performanceMonitor = {
  // Monitor animation frame rate
  monitorFPS: (callback: (fps: number) => void) => {
    let lastTime = performance.now();
    let frameCount = 0;
    
    const measureFPS = () => {
      const currentTime = performance.now();
      frameCount++;
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        callback(fps);
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measureFPS);
    };
    
    requestAnimationFrame(measureFPS);
  },

  // Check if device supports hardware acceleration
  supportsHardwareAcceleration: (): boolean => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  },

  // Measure paint performance
  measurePaintTime: (elementSelector: string): Promise<number> => {
    return new Promise((resolve) => {
      const element = document.querySelector(elementSelector);
      if (!element) {
        resolve(0);
        return;
      }

      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const paintEntry = entries.find(entry => entry.name === 'paint');
        if (paintEntry) {
          resolve(paintEntry.duration);
          observer.disconnect();
        }
      });

      observer.observe({ entryTypes: ['paint'] });
    });
  }
};

// Focus management utilities
export const focusManager = {
  // Create a focus trap for modals and overlays
  createFocusTrap: (container: HTMLElement): (() => void) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const closeButton = container.querySelector('[data-close]') as HTMLElement;
        if (closeButton) {
          closeButton.click();
        }
      }
    };

    container.addEventListener('keydown', handleTabKey);
    container.addEventListener('keydown', handleEscapeKey);

    // Focus first element
    if (firstElement) {
      firstElement.focus();
    }

    // Return cleanup function
    return () => {
      container.removeEventListener('keydown', handleTabKey);
      container.removeEventListener('keydown', handleEscapeKey);
    };
  },

  // Manage focus restoration
  saveFocus: (): (() => void) => {
    const activeElement = document.activeElement as HTMLElement;
    
    return () => {
      if (activeElement && activeElement.focus) {
        activeElement.focus();
      }
    };
  },

  // Skip link functionality
  createSkipLink: (targetId: string, text: string = 'Skip to main content'): HTMLElement => {
    const skipLink = document.createElement('a');
    skipLink.href = `#${targetId}`;
    skipLink.textContent = text;
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-cyberpunk-cyan focus:text-cyberpunk-dark focus:rounded-lg focus:font-orbitron focus:font-semibold';
    
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(targetId);
      if (target) {
        target.focus();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });

    return skipLink;
  }
};

// Screen reader utilities
export const screenReaderUtils = {
  // Create accessible descriptions for decorative effects
  createAriaDescription: (effect: string): string => {
    const descriptions = {
      'neon-glow': 'Decorative neon glow effect',
      'particle-animation': 'Animated background particles for visual enhancement',
      'glitch-effect': 'Cyberpunk-style glitch animation',
      'matrix-background': 'Matrix-style background pattern',
      'loading-animation': 'Content is loading',
      'pulse-effect': 'Pulsing visual effect',
      'gradient-background': 'Gradient background for visual appeal',
      'glassmorphism': 'Translucent glass-like visual effect'
    };
    
    return descriptions[effect] || 'Decorative visual effect';
  },

  // Announce dynamic content changes
  announceToScreenReader: (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    announcer.textContent = message;
    
    document.body.appendChild(announcer);
    
    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcer);
    }, 1000);
  },

  // Create accessible loading states
  createLoadingAnnouncement: (isLoading: boolean, context: string = 'content') => {
    if (isLoading) {
      screenReaderUtils.announceToScreenReader(`Loading ${context}, please wait`);
    } else {
      screenReaderUtils.announceToScreenReader(`${context} loaded successfully`);
    }
  }
};

// Device capability detection
export const deviceCapabilities = {
  // Check for reduced motion preference
  prefersReducedMotion: (): boolean => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  // Check for high contrast preference
  prefersHighContrast: (): boolean => {
    return window.matchMedia('(prefers-contrast: high)').matches;
  },

  // Check for color scheme preference
  prefersDarkMode: (): boolean => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  },

  // Check device performance capabilities
  isLowEndDevice: (): boolean => {
    // Check for hardware concurrency (CPU cores)
    const cores = navigator.hardwareConcurrency || 1;
    
    // Check for device memory (if available)
    const memory = (navigator as any).deviceMemory || 4;
    
    // Check for connection speed
    const connection = (navigator as any).connection;
    const isSlowConnection = connection && (
      connection.effectiveType === 'slow-2g' || 
      connection.effectiveType === '2g' ||
      connection.saveData
    );
    
    return cores <= 2 || memory <= 2 || isSlowConnection;
  },

  // Check for touch support
  isTouchDevice: (): boolean => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  // Check for hover support
  supportsHover: (): boolean => {
    return window.matchMedia('(hover: hover)').matches;
  }
};

// Accessibility testing utilities
export const accessibilityTester = {
  // Test all color combinations in the current theme
  testColorContrast: (): { passed: number; failed: number; results: any[] } => {
    const results = [];
    let passed = 0;
    let failed = 0;

    Object.entries(contrastRatios).forEach(([key, result]) => {
      const testResult = {
        combination: key,
        ratio: result.ratio,
        wcagAA: result.aa,
        wcagAAA: result.aaa,
        status: result.aa ? 'PASS' : 'FAIL'
      };
      
      results.push(testResult);
      
      if (result.aa) {
        passed++;
      } else {
        failed++;
      }
    });

    return { passed, failed, results };
  },

  // Test keyboard navigation
  testKeyboardNavigation: (): Promise<boolean> => {
    return new Promise((resolve) => {
      const focusableElements = document.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      let currentIndex = 0;
      let allFocusable = true;

      const testNextElement = () => {
        if (currentIndex >= focusableElements.length) {
          resolve(allFocusable);
          return;
        }

        const element = focusableElements[currentIndex] as HTMLElement;
        element.focus();

        // Check if element is actually focused
        if (document.activeElement !== element) {
          allFocusable = false;
        }

        currentIndex++;
        setTimeout(testNextElement, 10);
      };

      testNextElement();
    });
  },

  // Generate accessibility report
  generateAccessibilityReport: async (): Promise<{
    colorContrast: any;
    keyboardNavigation: boolean;
    deviceCapabilities: any;
    recommendations: string[];
  }> => {
    const colorContrast = accessibilityTester.testColorContrast();
    const keyboardNavigation = await accessibilityTester.testKeyboardNavigation();
    
    const capabilities = {
      prefersReducedMotion: deviceCapabilities.prefersReducedMotion(),
      prefersHighContrast: deviceCapabilities.prefersHighContrast(),
      isLowEndDevice: deviceCapabilities.isLowEndDevice(),
      isTouchDevice: deviceCapabilities.isTouchDevice(),
      supportsHover: deviceCapabilities.supportsHover()
    };

    const recommendations = [];
    
    if (colorContrast.failed > 0) {
      recommendations.push(`Improve color contrast for ${colorContrast.failed} color combinations`);
    }
    
    if (!keyboardNavigation) {
      recommendations.push('Fix keyboard navigation issues');
    }
    
    if (capabilities.prefersReducedMotion) {
      recommendations.push('Ensure reduced motion preferences are respected');
    }
    
    if (capabilities.isLowEndDevice) {
      recommendations.push('Optimize performance for low-end devices');
    }

    return {
      colorContrast,
      keyboardNavigation,
      deviceCapabilities: capabilities,
      recommendations
    };
  }
};
