import React from 'react';
import { motion } from 'framer-motion';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

interface CyberpunkLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'pulse' | 'dots' | 'circuit' | 'matrix';
  color?: 'cyan' | 'magenta' | 'blue' | 'green';
  className?: string;
}

export const CyberpunkLoader: React.FC<CyberpunkLoaderProps> = ({
  size = 'md',
  variant = 'pulse',
  color = 'cyan',
  className = ''
}) => {
  const deviceCapabilities = useDeviceCapabilities();

  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-20 h-20'
  };

  const colorClasses = {
    cyan: {
      primary: 'text-cyberpunk-cyan border-cyberpunk-cyan',
      glow: 'shadow-neon-cyan',
      bg: 'bg-cyberpunk-cyan'
    },
    magenta: {
      primary: 'text-cyberpunk-magenta border-cyberpunk-magenta',
      glow: 'shadow-neon-magenta',
      bg: 'bg-cyberpunk-magenta'
    },
    blue: {
      primary: 'text-cyberpunk-blue border-cyberpunk-blue',
      glow: 'shadow-neon-blue',
      bg: 'bg-cyberpunk-blue'
    },
    green: {
      primary: 'text-cyberpunk-green border-cyberpunk-green',
      glow: 'shadow-neon-green',
      bg: 'bg-cyberpunk-green'
    }
  };

  const colors = colorClasses[color];

  if (deviceCapabilities.prefersReducedMotion) {
    return (
      <div className={`${sizeClasses[size]} ${colors.primary} ${className} flex items-center justify-center`}>
        <div className={`w-2 h-2 ${colors.bg} rounded-full`} />
      </div>
    );
  }

  const renderPulseLoader = () => (
    <motion.div
      className={`${sizeClasses[size]} ${colors.primary} ${colors.glow} ${className} rounded-full border-2 border-dashed relative flex items-center justify-center`}
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        className={`w-3 h-3 ${colors.bg} rounded-full`}
        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );

  const renderDotsLoader = () => (
    <div className={`flex space-x-2 ${className}`}>
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className={`w-3 h-3 ${colors.bg} rounded-full ${colors.glow}`}
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: index * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );

  const renderCircuitLoader = () => (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <motion.div
        className={`absolute inset-0 border-2 ${colors.primary} rounded-lg`}
        animate={{ 
          borderColor: [
            `rgba(${color === 'cyan' ? '0, 255, 255' : color === 'magenta' ? '255, 0, 255' : color === 'blue' ? '0, 128, 255' : '0, 255, 65'}, 0.3)`,
            `rgba(${color === 'cyan' ? '0, 255, 255' : color === 'magenta' ? '255, 0, 255' : color === 'blue' ? '0, 128, 255' : '0, 255, 65'}, 1)`,
            `rgba(${color === 'cyan' ? '0, 255, 255' : color === 'magenta' ? '255, 0, 255' : color === 'blue' ? '0, 128, 255' : '0, 255, 65'}, 0.3)`
          ]
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute top-1/2 left-1/2 w-1 h-1 ${colors.bg} rounded-full transform -translate-x-1/2 -translate-y-1/2`}
        animate={{ 
          scale: [1, 2, 1],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Circuit lines */}
      <motion.div
        className={`absolute top-0 left-1/2 w-px h-2 ${colors.bg} transform -translate-x-1/2`}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className={`absolute bottom-0 left-1/2 w-px h-2 ${colors.bg} transform -translate-x-1/2`}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className={`absolute left-0 top-1/2 w-2 h-px ${colors.bg} transform -translate-y-1/2`}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
      />
      <motion.div
        className={`absolute right-0 top-1/2 w-2 h-px ${colors.bg} transform -translate-y-1/2`}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
      />
    </div>
  );

  const renderMatrixLoader = () => (
    <div className={`${sizeClasses[size]} ${className} relative overflow-hidden rounded-lg border ${colors.primary}`}>
      <div className="absolute inset-0 bg-cyberpunk-dark/80" />
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-px ${colors.bg} opacity-60`}
          style={{ left: `${25 * (i + 1)}%`, height: '100%' }}
          animate={{ 
            y: ['-100%', '100%'],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "linear"
          }}
        />
      ))}
      <motion.div
        className={`absolute inset-0 border ${colors.primary}`}
        animate={{ 
          boxShadow: [
            `0 0 5px rgba(${color === 'cyan' ? '0, 255, 255' : color === 'magenta' ? '255, 0, 255' : color === 'blue' ? '0, 128, 255' : '0, 255, 65'}, 0.3)`,
            `0 0 15px rgba(${color === 'cyan' ? '0, 255, 255' : color === 'magenta' ? '255, 0, 255' : color === 'blue' ? '0, 128, 255' : '0, 255, 65'}, 0.6)`,
            `0 0 5px rgba(${color === 'cyan' ? '0, 255, 255' : color === 'magenta' ? '255, 0, 255' : color === 'blue' ? '0, 128, 255' : '0, 255, 65'}, 0.3)`
          ]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );

  const loaderVariants = {
    pulse: renderPulseLoader,
    dots: renderDotsLoader,
    circuit: renderCircuitLoader,
    matrix: renderMatrixLoader
  };

  return loaderVariants[variant]();
};