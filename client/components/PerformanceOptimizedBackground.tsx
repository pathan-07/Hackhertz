import React, { useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PerformanceOptimizedBackgroundProps {
  className?: string;
  children?: React.ReactNode;
}

export const PerformanceOptimizedBackground: React.FC<PerformanceOptimizedBackgroundProps> = ({
  className = '',
  children,
}) => {
  const [deviceInfo, setDeviceInfo] = useState({
    isMobile: false,
    isLowEnd: false,
    supportsBackdropFilter: true,
  });
  
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const checkDevice = () => {
      const isMobile = window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      
      // Detect low-end devices based on hardware concurrency and memory
      const isLowEnd = (
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
        // @ts-ignore - memory is not in standard types but exists on some browsers
        (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
        isMobile
      );

      // Check backdrop-filter support
      const supportsBackdropFilter = CSS.supports('backdrop-filter', 'blur(10px)') || 
                                   CSS.supports('-webkit-backdrop-filter', 'blur(10px)');

      setDeviceInfo({ isMobile, isLowEnd, supportsBackdropFilter });
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Optimized particle configuration
  const particleConfig = useMemo(() => {
    if (shouldReduceMotion) return { count: 0, size: 0 };
    if (deviceInfo.isLowEnd) return { count: 8, size: 2 };
    if (deviceInfo.isMobile) return { count: 12, size: 3 };
    return { count: 20, size: 4 };
  }, [deviceInfo, shouldReduceMotion]);

  // Generate optimized particles
  const particles = useMemo(() => {
    if (particleConfig.count === 0) return [];
    
    return Array.from({ length: particleConfig.count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * particleConfig.size + 1,
      color: ['#00ffff', '#ff00ff', '#0080ff'][i % 3],
      duration: Math.random() * 15 + 20, // Slower for better performance
      delay: Math.random() * 10,
    }));
  }, [particleConfig]);

  // CSS-based grid background for better performance
  const gridStyles = useMemo(() => {
    const opacity = deviceInfo.isLowEnd ? 0.05 : 0.1;
    const size = deviceInfo.isMobile ? '40px 40px' : '30px 30px';
    
    return {
      backgroundImage: `
        linear-gradient(rgba(0, 255, 255, ${opacity}) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 255, 255, ${opacity}) 1px, transparent 1px)
      `,
      backgroundSize: size,
    };
  }, [deviceInfo]);

  return (
    <div className={`relative ${className}`}>
      {/* CSS Grid Background - Most performant */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={gridStyles}
      />

      {/* Optimized Floating Particles */}
      {!shouldReduceMotion && particles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                boxShadow: deviceInfo.isLowEnd 
                  ? `0 0 ${particle.size}px ${particle.color}`
                  : `0 0 ${particle.size * 2}px ${particle.color}, 0 0 ${particle.size * 4}px ${particle.color}`,
                opacity: deviceInfo.isLowEnd ? 0.4 : 0.6,
              }}
              animate={{
                y: [0, -20, -40, -20, 0],
                x: [0, 10, -5, 3, 0],
                opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
                scale: deviceInfo.isLowEnd ? [1, 1.1, 1] : [1, 1.2, 0.8, 1.1, 1],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Gradient Overlay for Text Readability */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyberpunk-space/10 to-cyberpunk-space/30" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default PerformanceOptimizedBackground;