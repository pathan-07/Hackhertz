import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

interface CyberpunkTransitionProps {
  children: React.ReactNode;
  show: boolean;
  variant?: 'fade' | 'slide' | 'scale' | 'glitch' | 'matrix';
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  delay?: number;
  className?: string;
}

export const CyberpunkTransition: React.FC<CyberpunkTransitionProps> = ({
  children,
  show,
  variant = 'fade',
  direction = 'up',
  duration = 0.5,
  delay = 0,
  className = ''
}) => {
  const deviceCapabilities = useDeviceCapabilities();

  if (deviceCapabilities.prefersReducedMotion) {
    return show ? <div className={className}>{children}</div> : null;
  }

  const fadeVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const slideVariants = {
    initial: {
      opacity: 0,
      x: direction === 'left' ? -50 : direction === 'right' ? 50 : 0,
      y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0
    },
    exit: {
      opacity: 0,
      x: direction === 'left' ? 50 : direction === 'right' ? -50 : 0,
      y: direction === 'up' ? -50 : direction === 'down' ? 50 : 0
    }
  };

  const scaleVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 }
  };

  const glitchVariants = {
    initial: { 
      opacity: 0, 
      x: 0,
      filter: 'hue-rotate(0deg)'
    },
    animate: { 
      opacity: 1, 
      x: [0, -2, 2, 0],
      filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)'],
      transition: {
        x: { duration: 0.2, repeat: 2 },
        filter: { duration: 0.3, repeat: 1 },
        opacity: { duration: 0.1 }
      }
    },
    exit: { 
      opacity: 0,
      x: [0, 2, -2, 0],
      filter: ['hue-rotate(0deg)', 'hue-rotate(-90deg)', 'hue-rotate(0deg)'],
      transition: {
        x: { duration: 0.2, repeat: 2 },
        filter: { duration: 0.3, repeat: 1 },
        opacity: { duration: 0.1, delay: 0.4 }
      }
    }
  };

  const matrixVariants = {
    initial: { 
      opacity: 0,
      y: -20,
      filter: 'brightness(0) contrast(1)'
    },
    animate: { 
      opacity: 1,
      y: 0,
      filter: 'brightness(1) contrast(1)',
      transition: {
        opacity: { duration: 0.1 },
        y: { duration: 0.3 },
        filter: { duration: 0.5, delay: 0.2 }
      }
    },
    exit: { 
      opacity: 0,
      y: 20,
      filter: 'brightness(2) contrast(2)',
      transition: {
        filter: { duration: 0.2 },
        opacity: { duration: 0.3, delay: 0.2 },
        y: { duration: 0.3, delay: 0.2 }
      }
    }
  };

  const variants = {
    fade: fadeVariants,
    slide: slideVariants,
    scale: scaleVariants,
    glitch: glitchVariants,
    matrix: matrixVariants
  };

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          className={className}
          variants={variants[variant]}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            duration,
            delay,
            ease: variant === 'glitch' ? 'easeInOut' : 'easeOut'
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Page transition wrapper
interface CyberpunkPageTransitionProps {
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
}

export const CyberpunkPageTransition: React.FC<CyberpunkPageTransitionProps> = ({
  children,
  isLoading = false,
  className = ''
}) => {
  const deviceCapabilities = useDeviceCapabilities();

  if (deviceCapabilities.prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center min-h-screen"
          >
            <div className="text-center space-y-4">
              <motion.div
                className="w-16 h-16 border-4 border-cyberpunk-cyan border-t-transparent rounded-full mx-auto"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.p
                className="text-cyberpunk-cyan font-orbitron"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                INITIALIZING...
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};