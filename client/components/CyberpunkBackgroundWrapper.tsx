import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FloatingParticles from './FloatingParticles';
import NeonGrid from './NeonGrid';
import MatrixBackground from './MatrixBackground';

interface CyberpunkBackgroundWrapperProps {
  variant?: 'particles' | 'grid' | 'matrix' | 'mixed';
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
  children?: React.ReactNode;
}

export const CyberpunkBackgroundWrapper: React.FC<CyberpunkBackgroundWrapperProps> = ({
  variant = 'mixed',
  intensity = 'medium',
  className = '',
  children,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check for mobile devices
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };

    // Check for reduced motion preference
    const checkReducedMotion = () => {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };

    checkMobile();
    checkReducedMotion();

    window.addEventListener('resize', checkMobile);
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', checkReducedMotion);

    return () => {
      window.removeEventListener('resize', checkMobile);
      mediaQuery.removeEventListener('change', checkReducedMotion);
    };
  }, []);

  // Adjust particle count based on device and intensity
  const getParticleCount = () => {
    const baseCount = {
      low: isMobile ? 8 : 15,
      medium: isMobile ? 12 : 25,
      high: isMobile ? 16 : 35,
    };
    return reducedMotion ? Math.floor(baseCount[intensity] / 2) : baseCount[intensity];
  };

  // Render background based on variant
  const renderBackground = () => {
    if (reducedMotion) {
      // Simplified background for reduced motion
      return (
        <NeonGrid
          variant="lines"
          color="cyan"
          intensity="low"
          animated={false}
          className="opacity-30"
        />
      );
    }

    switch (variant) {
      case 'particles':
        return (
          <FloatingParticles
            count={getParticleCount()}
            size={intensity === 'high' ? 'medium' : 'small'}
            colors={['#00ffff', '#ff00ff', '#0080ff', '#00ff41']}
          />
        );

      case 'grid':
        return (
          <NeonGrid
            variant="lines"
            color="cyan"
            intensity={intensity}
            animated={true}
          />
        );

      case 'matrix':
        return (
          <MatrixBackground
            color="#00ffff"
            speed={intensity === 'high' ? 1.5 : intensity === 'medium' ? 1 : 0.7}
            density={intensity === 'high' ? 0.03 : intensity === 'medium' ? 0.02 : 0.015}
          />
        );

      case 'mixed':
      default:
        return (
          <>
            {/* Base grid */}
            <NeonGrid
              variant="lines"
              color="cyan"
              intensity="low"
              animated={true}
              className="opacity-40"
            />
            
            {/* Floating particles */}
            <FloatingParticles
              count={getParticleCount()}
              size="small"
              colors={['#00ffff', '#ff00ff', '#0080ff']}
            />
            
            {/* Circuit dots for accent */}
            <NeonGrid
              variant="dots"
              color="magenta"
              intensity="low"
              animated={true}
              className="opacity-20"
            />
          </>
        );
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {renderBackground()}
        
        {/* Gradient overlay for better text readability */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-cyberpunk-space/20 to-cyberpunk-space/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default CyberpunkBackgroundWrapper;