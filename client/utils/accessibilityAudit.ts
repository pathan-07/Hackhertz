// Comprehensive accessibility audit for cyberpunk theme

export interface AccessibilityIssue {
  element: Element;
  issue: string;
  severity: 'error' | 'warning' | 'info';
  wcagGuideline: string;
  suggestion: string;
}

export interface AccessibilityReport {
  issues: AccessibilityIssue[];
  score: number;
  totalElements: number;
  passedChecks: number;
  failedChecks: number;
}

export const checkColorContrast = (element: Element): AccessibilityIssue[] => {
  const issues: AccessibilityIssue[] = [];
  const computedStyle = getComputedStyle(element);
  const color = computedStyle.color;
  const backgroundColor = computedStyle.backgroundColor;
  
  // Parse RGB values (simplified - would need more robust parsing in production)
  const parseRGB = (rgbString: string): [number, number, number] | null => {
    const match = rgbString.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) {
      return [parseInt(match[1]), parseInt(match[2]), parseInt(match[3])];
    }
    return null;
  };
  
  const calculateLuminance = (r: number, g: number, b: number): number => {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };
  
  const calculateContrastRatio = (l1: number, l2: number): number => {
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  };
  
  const textColor = parseRGB(color);
  const bgColor = parseRGB(backgroundColor);
  
  if (textColor && bgColor) {
    const textLuminance = calculateLuminance(...textColor);
    const bgLuminance = calculateLuminance(...bgColor);
    const contrastRatio = calculateContrastRatio(textLuminance, bgLuminance);
    
    const fontSize = parseFloat(computedStyle.fontSize);
    const fontWeight = computedStyle.fontWeight;
    const isLargeText = fontSize >= 18 || (fontSize >= 14 && (fontWeight === 'bold' || parseInt(fontWeight) >= 700));
    
    const requiredRatio = isLargeText ? 3 : 4.5;
    
    if (contrastRatio < requiredRatio) {
      issues.push({
        element,
        issue: `Insufficient color contrast: ${contrastRatio.toFixed(2)}:1 (required: ${requiredRatio}:1)`,
        severity: 'error',
        wcagGuideline: 'WCAG 2.1 AA - 1.4.3 Contrast (Minimum)',
        suggestion: 'Increase contrast between text and background colors'
      });
    }
  }
  
  return issues;
};

export const checkFocusIndicators = (element: Element): AccessibilityIssue[] => {
  const issues: AccessibilityIssue[] = [];
  
  if (element.matches('button, a, input, select, textarea, [tabindex]')) {
    const computedStyle = getComputedStyle(element, ':focus');
    const outline = computedStyle.outline;
    const boxShadow = computedStyle.boxShadow;
    
    if (outline === 'none' && boxShadow === 'none') {
      issues.push({
        element,
        issue: 'No visible focus indicator',
        severity: 'error',
        wcagGuideline: 'WCAG 2.1 AA - 2.4.7 Focus Visible',
        suggestion: 'Add visible focus indicators using outline or box-shadow'
      });
    }
  }
  
  return issues;
};

export const checkAriaLabels = (element: Element): AccessibilityIssue[] => {
  const issues: AccessibilityIssue[] = [];
  
  // Check buttons without accessible names
  if (element.matches('button') && !element.textContent?.trim()) {
    const ariaLabel = element.getAttribute('aria-label');
    const ariaLabelledby = element.getAttribute('aria-labelledby');
    
    if (!ariaLabel && !ariaLabelledby) {
      issues.push({
        element,
        issue: 'Button without accessible name',
        severity: 'error',
        wcagGuideline: 'WCAG 2.1 AA - 4.1.2 Name, Role, Value',
        suggestion: 'Add aria-label or ensure button has visible text content'
      });
    }
  }
  
  // Check images without alt text
  if (element.matches('img')) {
    const alt = element.getAttribute('alt');
    if (alt === null) {
      issues.push({
        element,
        issue: 'Image without alt attribute',
        severity: 'error',
        wcagGuideline: 'WCAG 2.1 AA - 1.1.1 Non-text Content',
        suggestion: 'Add descriptive alt text or alt="" for decorative images'
      });
    }
  }
  
  // Check form inputs without labels
  if (element.matches('input, select, textarea')) {
    const id = element.getAttribute('id');
    const ariaLabel = element.getAttribute('aria-label');
    const ariaLabelledby = element.getAttribute('aria-labelledby');
    
    let hasLabel = false;
    if (id) {
      hasLabel = !!document.querySelector(`label[for="${id}"]`);
    }
    
    if (!hasLabel && !ariaLabel && !ariaLabelledby) {
      issues.push({
        element,
        issue: 'Form input without accessible label',
        severity: 'error',
        wcagGuideline: 'WCAG 2.1 AA - 3.3.2 Labels or Instructions',
        suggestion: 'Associate input with a label element or add aria-label'
      });
    }
  }
  
  return issues;
};

export const checkKeyboardNavigation = (): AccessibilityIssue[] => {
  const issues: AccessibilityIssue[] = [];
  const focusableElements = document.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  focusableElements.forEach(element => {
    const tabIndex = element.getAttribute('tabindex');
    if (tabIndex && parseInt(tabIndex) > 0) {
      issues.push({
        element,
        issue: 'Positive tabindex found',
        severity: 'warning',
        wcagGuideline: 'WCAG 2.1 AA - 2.4.3 Focus Order',
        suggestion: 'Use tabindex="0" or rely on natural tab order instead of positive values'
      });
    }
  });
  
  return issues;
};

export const checkAnimationPreferences = (): AccessibilityIssue[] => {
  const issues: AccessibilityIssue[] = [];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    const animatedElements = document.querySelectorAll('[class*="animate"], [style*="animation"]');
    
    animatedElements.forEach(element => {
      const computedStyle = getComputedStyle(element);
      if (computedStyle.animationDuration !== '0s' && computedStyle.animationDuration !== 'initial') {
        issues.push({
          element,
          issue: 'Animation not respecting reduced motion preference',
          severity: 'warning',
          wcagGuideline: 'WCAG 2.1 AAA - 2.3.3 Animation from Interactions',
          suggestion: 'Disable or reduce animations when prefers-reduced-motion is set'
        });
      }
    });
  }
  
  return issues;
};

export const checkHeadingStructure = (): AccessibilityIssue[] => {
  const issues: AccessibilityIssue[] = [];
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  
  let previousLevel = 0;
  headings.forEach(heading => {
    const level = parseInt(heading.tagName.charAt(1));
    
    if (level > previousLevel + 1) {
      issues.push({
        element: heading,
        issue: `Heading level skipped (h${previousLevel} to h${level})`,
        severity: 'warning',
        wcagGuideline: 'WCAG 2.1 AAA - 1.3.1 Info and Relationships',
        suggestion: 'Use heading levels in sequential order'
      });
    }
    
    previousLevel = level;
  });
  
  return issues;
};

export const runAccessibilityAudit = (): AccessibilityReport => {
  const allElements = document.querySelectorAll('*');
  const issues: AccessibilityIssue[] = [];
  
  // Run all checks
  allElements.forEach(element => {
    issues.push(...checkColorContrast(element));
    issues.push(...checkFocusIndicators(element));
    issues.push(...checkAriaLabels(element));
  });
  
  issues.push(...checkKeyboardNavigation());
  issues.push(...checkAnimationPreferences());
  issues.push(...checkHeadingStructure());
  
  const totalElements = allElements.length;
  const failedChecks = issues.filter(issue => issue.severity === 'error').length;
  const warningChecks = issues.filter(issue => issue.severity === 'warning').length;
  const passedChecks = totalElements - failedChecks - warningChecks;
  
  const score = Math.max(0, Math.round(((passedChecks) / totalElements) * 100));
  
  return {
    issues,
    score,
    totalElements,
    passedChecks,
    failedChecks: failedChecks + warningChecks
  };
};

export const generateAccessibilityReport = (): string => {
  const report = runAccessibilityAudit();
  
  let reportText = `
Accessibility Audit Report
==========================

Overall Score: ${report.score}/100
Total Elements: ${report.totalElements}
Passed Checks: ${report.passedChecks}
Failed Checks: ${report.failedChecks}

Issues Found:
`;

  if (report.issues.length === 0) {
    reportText += '\n✅ No accessibility issues found!';
  } else {
    report.issues.forEach((issue, index) => {
      const severityIcon = issue.severity === 'error' ? '❌' : issue.severity === 'warning' ? '⚠️' : 'ℹ️';
      reportText += `
${index + 1}. ${severityIcon} ${issue.issue}
   Element: ${issue.element.tagName.toLowerCase()}${issue.element.className ? '.' + issue.element.className.split(' ').join('.') : ''}
   WCAG: ${issue.wcagGuideline}
   Suggestion: ${issue.suggestion}
`;
    });
  }
  
  return reportText;
};

export const logAccessibilityReport = (): void => {
  console.log(generateAccessibilityReport());
};

// Auto-fix some common accessibility issues
export const autoFixAccessibilityIssues = (): void => {
  // Add focus indicators to elements that need them
  const focusableElements = document.querySelectorAll(
    'button:not([class*="focus"]), a:not([class*="focus"]), input:not([class*="focus"])'
  );
  
  focusableElements.forEach(element => {
    if (!element.classList.contains('cyberpunk-focus')) {
      element.classList.add('cyberpunk-focus');
    }
  });
  
  // Add reduced motion class to body if preferred
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reduce-motion');
  }
  
  console.log('Applied automatic accessibility fixes');
};