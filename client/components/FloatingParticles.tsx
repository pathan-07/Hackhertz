import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface FloatingParticlesProps {
  count?: number;
  className?: string;
  colors?: string[];
  size?: 'small' | 'medium' | 'large';
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 20,
  className = '',
  colors = ['#00ffff', '#ff00ff', '#0080ff', '#00ff41'],
  size = 'medium',
}) => {
  const particles = useMemo(() => {
    const sizeMap = {
      small: { min: 1, max: 3 },
      medium: { min: 2, max: 5 },
      large: { min: 4, max: 8 },
    };

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (sizeMap[size].max - sizeMap[size].min) + sizeMap[size].min,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 10 + 15, // 15-25 seconds
      delay: Math.random() * 5,
    }));
  }, [count, colors, size]);

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full opacity-60"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}, 0 0 ${particle.size * 4}px ${particle.color}`,
          }}
          animate={{
            y: [0, -30, -60, -30, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [0.3, 0.8, 0.6, 0.9, 0.3],
            scale: [1, 1.2, 0.8, 1.1, 1],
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
  );
};

export default FloatingParticles;