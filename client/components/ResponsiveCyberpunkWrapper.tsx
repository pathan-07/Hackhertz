import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ResponsiveCyberpunkWrapperProps {
  children: React.ReactNode;
  className?: string;
  enableBackgroundEffects?: boolean;
  enableAnimations?: boolean;
  glowIntensity?: 'low' | 'medium' | 'high';
}

export const ResponsiveCyberpunkWrapper: React.FC<ResponsiveCyberpunkWrapperProps> = ({
  children,
  className = '',
  enableBackgroundEffects = true,
  enableAnimations = true,
  glowIntensity = 'medium'
}) => {
  const [deviceCapabilities, setDeviceCapabilities] = useState({
    isMobile: false,
    isLowEnd: false,
    prefersReducedMotion: false,
    supportsBackdropFilter: true,
    screenSize: 'desktop' as 'mobile' | 'tablet' | 'desktop'
  });

  useEffect(() => {
    const checkDeviceCapabilities = () => {
      const isMobile = window.innerWidth <= 768;
      const isLowEnd = window.innerWidth <= 480;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const supportsBackdropFilter = CSS.supports('backdrop-filter', 'blur(10px)') || 
                                   CSS.supports('-webkit-backdrop-filter', 'blur(10px)');
      
      let screenSize: 'mobile' | 'tablet' | 'desktop' = 'desktop';
      if (window.innerWidth <= 480) {
        screenSize = 'mobile';
      } else if (window.innerWidth <= 768) {
        screenSize = 'tablet';
      }

      setDeviceCapabilities({
        isMobile,
        isLowEnd,
        prefersReducedMotion,
        supportsBackdropFilter,
        screenSize
      });
    };

    checkDeviceCapabilities();
    window.addEventListener('resize', checkDeviceCapabilities);
    
    // Listen for reduced motion preference changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', checkDeviceCapabilities);

    return () => {
      window.removeEventListener('resize', checkDeviceCapabilities);
      mediaQuery.removeEventListener('change', checkDeviceCapabilities);
    };
  }, []);

  const getResponsiveClasses = () => {
    const classes = [];
    
    // Base responsive classes
    classes.push('cyberpunk-responsive');
    
    // Glow intensity based on device capabilities
    if (!deviceCapabilities.prefersReducedMotion) {
      if (deviceCapabilities.isLowEnd) {
        classes.push('neon-responsive');
      } else if (deviceCapabilities.isMobile) {
        classes.push('neon-responsive');
      } else {
        switch (glowIntensity) {
          case 'low':
            classes.push('shadow-neon-sm');
            break;
          case 'high':
            classes.push('shadow-neon-lg');
            break;
          default:
            classes.push('shadow-neon-md');
        }
      }
    }
    
    // Touch-friendly sizing
    if (deviceCapabilities.isMobile) {
      classes.push('touch-friendly');
    }
    
    // Reduced motion safety
    if (deviceCapabilities.prefersReducedMotion) {
      classes.push('reduced-motion-safe');
    }
    
    return classes.join(' ');
  };

  const getBackgroundPattern = () => {
    if (!enableBackgroundEffects || deviceCapabilities.prefersReducedMotion) {
      return '';
    }
    
    switch (deviceCapabilities.screenSize) {
      case 'mobile':
        return 'bg-cyberpunk-grid-sm bg-cyberpunk-grid-sm opacity-15';
      case 'tablet':
        return 'bg-cyberpunk-grid-mobile bg-cyberpunk-grid-mobile opacity-25';
      default:
        return 'bg-cyberpunk-grid bg-cyberpunk-grid opacity-30';
    }
  };

  const shouldEnableAnimations = () => {
    return enableAnimations && 
           !deviceCapabilities.prefersReducedMotion && 
           !deviceCapabilities.isLowEnd;
  };

  const getAnimationProps = () => {
    if (!shouldEnableAnimations()) {
      return {};
    }
    
    // Slower animations on mobile for better performance
    const duration = deviceCapabilities.isMobile ? 0.8 : 0.6;
    
    return {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration, ease: "easeOut" as const }
    };
  };

  const WrapperComponent = shouldEnableAnimations() ? motion.div : 'div';

  return (
    <WrapperComponent
      className={`
        relative
        ${getResponsiveClasses()}
        ${getBackgroundPattern()}
        ${className}
      `}
      {...getAnimationProps()}
    >
      {/* Performance-optimized background effects */}
      {enableBackgroundEffects && !deviceCapabilities.prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Reduced particle count on mobile */}
          {!deviceCapabilities.isLowEnd && (
            <>
              {[...Array(deviceCapabilities.isMobile ? 3 : 6)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-1 h-1 rounded-full ${
                    i % 3 === 0 ? 'bg-cyberpunk-cyan' : 
                    i % 3 === 1 ? 'bg-cyberpunk-magenta' : 
                    'bg-cyberpunk-blue'
                  }`}
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={shouldEnableAnimations() ? {
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  } : {}}
                  transition={{
                    duration: deviceCapabilities.isMobile ? 8 : 6,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </>
          )}
        </div>
      )}
      
      {children}
    </WrapperComponent>
  );
};

// Hook for accessing device capabilities in child components
export const useDeviceCapabilities = () => {
  const [capabilities, setCapabilities] = useState({
    isMobile: false,
    isLowEnd: false,
    prefersReducedMotion: false,
    supportsBackdropFilter: true,
    screenSize: 'desktop' as 'mobile' | 'tablet' | 'desktop'
  });

  useEffect(() => {
    const updateCapabilities = () => {
      const isMobile = window.innerWidth <= 768;
      const isLowEnd = window.innerWidth <= 480;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const supportsBackdropFilter = CSS.supports('backdrop-filter', 'blur(10px)') || 
                                   CSS.supports('-webkit-backdrop-filter', 'blur(10px)');
      
      let screenSize: 'mobile' | 'tablet' | 'desktop' = 'desktop';
      if (window.innerWidth <= 480) {
        screenSize = 'mobile';
      } else if (window.innerWidth <= 768) {
        screenSize = 'tablet';
      }

      setCapabilities({
        isMobile,
        isLowEnd,
        prefersReducedMotion,
        supportsBackdropFilter,
        screenSize
      });
    };

    updateCapabilities();
    window.addEventListener('resize', updateCapabilities);
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', updateCapabilities);

    return () => {
      window.removeEventListener('resize', updateCapabilities);
      mediaQuery.removeEventListener('change', updateCapabilities);
    };
  }, []);

  return capabilities;
};