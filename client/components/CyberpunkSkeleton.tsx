import React from 'react';
import { motion } from 'framer-motion';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

interface CyberpunkSkeletonProps {
  variant?: 'text' | 'card' | 'avatar' | 'button' | 'custom';
  width?: string | number;
  height?: string | number;
  className?: string;
  color?: 'cyan' | 'magenta' | 'blue' | 'green';
  lines?: number; // For text variant
  rounded?: boolean;
}

export const CyberpunkSkeleton: React.FC<CyberpunkSkeletonProps> = ({
  variant = 'text',
  width,
  height,
  className = '',
  color = 'cyan',
  lines = 3,
  rounded = false
}) => {
  const deviceCapabilities = useDeviceCapabilities();

  const colorClasses = {
    cyan: {
      bg: 'bg-cyberpunk-cyan/20',
      border: 'border-cyberpunk-cyan/30',
      glow: 'shadow-neon-cyan'
    },
    magenta: {
      bg: 'bg-cyberpunk-magenta/20',
      border: 'border-cyberpunk-magenta/30',
      glow: 'shadow-neon-magenta'
    },
    blue: {
      bg: 'bg-cyberpunk-blue/20',
      border: 'border-cyberpunk-blue/30',
      glow: 'shadow-neon-blue'
    },
    green: {
      bg: 'bg-cyberpunk-green/20',
      border: 'border-cyberpunk-green/30',
      glow: 'shadow-neon-green'
    }
  };

  const colors = colorClasses[color];

  const pulseAnimation = deviceCapabilities.prefersReducedMotion ? {} : {
    animate: {
      opacity: [0.4, 0.8, 0.4],
      scale: [1, 1.01, 1]
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const shimmerAnimation = deviceCapabilities.prefersReducedMotion ? {} : {
    animate: {
      backgroundPosition: ['200% 0', '-200% 0']
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "linear"
    }
  };

  const baseClasses = `
    ${colors.bg} ${colors.border} border
    ${rounded ? 'rounded-full' : 'rounded-lg'}
    ${deviceCapabilities.prefersReducedMotion ? '' : colors.glow}
    ${className}
    relative overflow-hidden
  `;

  const shimmerOverlay = !deviceCapabilities.prefersReducedMotion ? (
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      style={{
        backgroundSize: '200% 100%'
      }}
      {...shimmerAnimation}
    />
  ) : null;

  const renderTextSkeleton = () => (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, index) => (
        <motion.div
          key={index}
          className={`${baseClasses} h-4`}
          style={{
            width: index === lines - 1 ? '75%' : '100%',
            ...width && { width }
          }}
          {...pulseAnimation}
        >
          {shimmerOverlay}
        </motion.div>
      ))}
    </div>
  );

  const renderCardSkeleton = () => (
    <motion.div
      className={`${baseClasses} p-6 space-y-4`}
      style={{
        width: width || '100%',
        height: height || '200px'
      }}
      {...pulseAnimation}
    >
      {shimmerOverlay}
      
      {/* Card header */}
      <div className="flex items-center space-x-4">
        <motion.div
          className={`${colors.bg} ${colors.border} border rounded-full w-12 h-12`}
          {...pulseAnimation}
        />
        <div className="space-y-2 flex-1">
          <motion.div
            className={`${colors.bg} ${colors.border} border rounded h-4 w-3/4`}
            {...pulseAnimation}
          />
          <motion.div
            className={`${colors.bg} ${colors.border} border rounded h-3 w-1/2`}
            {...pulseAnimation}
          />
        </div>
      </div>
      
      {/* Card content */}
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <motion.div
            key={index}
            className={`${colors.bg} ${colors.border} border rounded h-3`}
            style={{ width: index === 2 ? '60%' : '100%' }}
            {...pulseAnimation}
          />
        ))}
      </div>
      
      {/* Card footer */}
      <div className="flex justify-between items-center pt-4">
        <motion.div
          className={`${colors.bg} ${colors.border} border rounded h-8 w-20`}
          {...pulseAnimation}
        />
        <motion.div
          className={`${colors.bg} ${colors.border} border rounded h-8 w-16`}
          {...pulseAnimation}
        />
      </div>
    </motion.div>
  );

  const renderAvatarSkeleton = () => (
    <motion.div
      className={`${baseClasses} rounded-full`}
      style={{
        width: width || '48px',
        height: height || '48px'
      }}
      {...pulseAnimation}
    >
      {shimmerOverlay}
    </motion.div>
  );

  const renderButtonSkeleton = () => (
    <motion.div
      className={`${baseClasses} px-6 py-3`}
      style={{
        width: width || '120px',
        height: height || '44px'
      }}
      {...pulseAnimation}
    >
      {shimmerOverlay}
    </motion.div>
  );

  const renderCustomSkeleton = () => (
    <motion.div
      className={baseClasses}
      style={{
        width: width || '100%',
        height: height || '20px'
      }}
      {...pulseAnimation}
    >
      {shimmerOverlay}
    </motion.div>
  );

  const skeletonVariants = {
    text: renderTextSkeleton,
    card: renderCardSkeleton,
    avatar: renderAvatarSkeleton,
    button: renderButtonSkeleton,
    custom: renderCustomSkeleton
  };

  return skeletonVariants[variant]();
};

// Preset skeleton components for common use cases
export const CyberpunkSkeletonCard: React.FC<Omit<CyberpunkSkeletonProps, 'variant'>> = (props) => (
  <CyberpunkSkeleton {...props} variant="card" />
);

export const CyberpunkSkeletonText: React.FC<Omit<CyberpunkSkeletonProps, 'variant'>> = (props) => (
  <CyberpunkSkeleton {...props} variant="text" />
);

export const CyberpunkSkeletonAvatar: React.FC<Omit<CyberpunkSkeletonProps, 'variant'>> = (props) => (
  <CyberpunkSkeleton {...props} variant="avatar" />
);

export const CyberpunkSkeletonButton: React.FC<Omit<CyberpunkSkeletonProps, 'variant'>> = (props) => (
  <CyberpunkSkeleton {...props} variant="button" />
);