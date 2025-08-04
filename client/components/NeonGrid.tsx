import React from 'react';
import { motion } from 'framer-motion';

interface NeonGridProps {
  variant?: 'lines' | 'dots' | 'circuit';
  color?: 'cyan' | 'magenta' | 'blue' | 'green';
  intensity?: 'low' | 'medium' | 'high';
  animated?: boolean;
  className?: string;
}

export const NeonGrid: React.FC<NeonGridProps> = ({
  variant = 'lines',
  color = 'cyan',
  intensity = 'medium',
  animated = true,
  className = '',
}) => {
  const colorMap = {
    cyan: '#00ffff',
    magenta: '#ff00ff',
    blue: '#0080ff',
    green: '#00ff41',
  };

  const intensityMap = {
    low: 0.1,
    medium: 0.2,
    high: 0.3,
  };

  const selectedColor = colorMap[color];
  const opacity = intensityMap[intensity];

  const gridStyles = {
    lines: {
      backgroundImage: `
        linear-gradient(${selectedColor}33 1px, transparent 1px),
        linear-gradient(90deg, ${selectedColor}33 1px, transparent 1px)
      `,
      backgroundSize: '30px 30px',
    },
    dots: {
      backgroundImage: `radial-gradient(circle at 1px 1px, ${selectedColor}66 1px, transparent 0)`,
      backgroundSize: '20px 20px',
    },
    circuit: {
      backgroundImage: `
        radial-gradient(circle at 25% 25%, ${selectedColor}44 2px, transparent 2px),
        radial-gradient(circle at 75% 75%, ${selectedColor}44 2px, transparent 2px),
        linear-gradient(${selectedColor}22 1px, transparent 1px),
        linear-gradient(90deg, ${selectedColor}22 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px, 40px 40px, 20px 20px, 20px 20px',
    },
  };

  const animationVariants = {
    initial: { opacity: opacity * 0.5 },
    animate: {
      opacity: [opacity * 0.5, opacity, opacity * 0.7, opacity],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  return (
    <motion.div
      className={`fixed inset-0 pointer-events-none ${className}`}
      style={gridStyles[variant]}
      variants={animated ? animationVariants : undefined}
      initial={animated ? 'initial' : undefined}
      animate={animated ? 'animate' : undefined}
    />
  );
};

export default NeonGrid;