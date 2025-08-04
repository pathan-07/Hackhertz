import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';
import { CyberpunkLoader } from './CyberpunkLoader';
import { useFocusIndicator, useAriaAnnouncements } from '../hooks/useFocusManagement';
import { usePerformanceOptimization } from '../hooks/usePerformanceOptimization';
import { screenReaderUtils } from '../utils/accessibility';

interface CyberpunkButtonProps {
  children: React.ReactNode;
  onClick?: () => void | Promise<void>;
  variant?: 'primary' | 'secondary' | 'ghost';
  color?: 'cyan' | 'magenta' | 'blue' | 'green';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  icon?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
  'aria-describedby'?: string;
  'data-testid'?: string;
}

export const CyberpunkButton: React.FC<CyberpunkButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  color = 'cyan',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  icon,
  type = 'button',
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  'data-testid': testId
}) => {
  const [isClicked, setIsClicked] = useState(false);
  const [ripples, setRipples] = useState<Array<{id: number, x: number, y: number}>>([]);
  const deviceCapabilities = useDeviceCapabilities();
  const focusRef = useFocusIndicator();
  const { announce } = useAriaAnnouncements();
  const { getOptimizedAnimationProps, getOptimizedGlowClass, shouldRenderEffect } = usePerformanceOptimization();

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const colorClasses = {
    cyan: {
      primary: 'bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-blue text-cyberpunk-dark border-cyberpunk-cyan',
      secondary: 'border-2 border-cyberpunk-cyan text-cyberpunk-cyan hover:bg-cyberpunk-cyan/10',
      ghost: 'text-cyberpunk-cyan hover:bg-cyberpunk-cyan/5',
      glow: 'shadow-neon-cyan',
      ripple: 'rgba(0, 255, 255, 0.4)'
    },
    magenta: {
      primary: 'bg-gradient-to-r from-cyberpunk-magenta to-cyberpunk-soft text-cyberpunk-dark border-cyberpunk-magenta',
      secondary: 'border-2 border-cyberpunk-magenta text-cyberpunk-magenta hover:bg-cyberpunk-magenta/10',
      ghost: 'text-cyberpunk-magenta hover:bg-cyberpunk-magenta/5',
      glow: 'shadow-neon-magenta',
      ripple: 'rgba(255, 0, 255, 0.4)'
    },
    blue: {
      primary: 'bg-gradient-to-r from-cyberpunk-blue to-cyberpunk-royal text-cyberpunk-ghost border-cyberpunk-blue',
      secondary: 'border-2 border-cyberpunk-blue text-cyberpunk-blue hover:bg-cyberpunk-blue/10',
      ghost: 'text-cyberpunk-blue hover:bg-cyberpunk-blue/5',
      glow: 'shadow-neon-blue',
      ripple: 'rgba(0, 128, 255, 0.4)'
    },
    green: {
      primary: 'bg-gradient-to-r from-cyberpunk-green to-cyberpunk-soft text-cyberpunk-dark border-cyberpunk-green',
      secondary: 'border-2 border-cyberpunk-green text-cyberpunk-green hover:bg-cyberpunk-green/10',
      ghost: 'text-cyberpunk-green hover:bg-cyberpunk-green/5',
      glow: 'shadow-neon-green',
      ripple: 'rgba(0, 255, 65, 0.4)'
    }
  };

  const colors = colorClasses[color];
  const isDisabled = disabled || loading;

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled || !onClick) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Add ripple effect only if animations are enabled
    if (shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion) {
      const newRipple = { id: Date.now(), x, y };
      setRipples(prev => [...prev, newRipple]);
      
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }

    setIsClicked(true);
    
    // Announce button activation to screen readers
    if (loading) {
      announce('Button activated, loading...', 'assertive');
    }
    
    try {
      await onClick();
      if (!loading) {
        announce('Action completed', 'polite');
      }
    } catch (error) {
      announce('Action failed', 'assertive');
    } finally {
      setTimeout(() => setIsClicked(false), 150);
    }
  };

  const baseClasses = `
    relative overflow-hidden font-orbitron font-semibold uppercase tracking-wider
    rounded-lg transition-all duration-300 transform-gpu focus-enhanced
    ${sizeClasses[size]}
    ${deviceCapabilities.isMobile ? 'touch-friendly' : ''}
    ${shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion ? 'hover:scale-105 active:scale-95' : ''}
    ${deviceCapabilities.isTouchDevice ? 'min-h-[44px] min-w-[44px]' : ''}
  `;

  const variantClasses = {
    primary: `${colors.primary} ${getOptimizedGlowClass(colors.glow)} ${shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion ? 'animate-pulse-glow-slow' : ''}`,
    secondary: `${colors.secondary} ${getOptimizedGlowClass(colors.glow)} bg-transparent`,
    ghost: `${colors.ghost} border-none bg-transparent`
  };

  const disabledClasses = isDisabled 
    ? 'opacity-50 cursor-not-allowed transform-none hover:scale-100' 
    : 'cursor-pointer';

  return (
    <motion.button
      ref={focusRef}
      type={type}
      onClick={handleClick}
      disabled={isDisabled}
      className={`${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`}
      aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
      aria-describedby={ariaDescribedBy}
      aria-disabled={isDisabled}
      aria-busy={loading}
      data-testid={testId}
      {...getOptimizedAnimationProps({
        whileHover: shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion && !isDisabled ? { 
          scale: 1.05,
          boxShadow: variant === 'primary' 
            ? `0 0 20px ${colors.ripple}, 0 0 40px ${colors.ripple}`
            : `0 0 15px ${colors.ripple}`
        } : {},
        whileTap: shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion && !isDisabled ? { scale: 0.95 } : {},
        initial: false,
        animate: isClicked && shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion ? {
          boxShadow: `0 0 25px ${colors.ripple}, 0 0 50px ${colors.ripple}`
        } : {},
        transition: { duration: 0.2 }
      })}
    >
      {/* Animated background sweep */}
      {shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: isClicked ? '100%' : '-100%' }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          aria-hidden="true"
        />
      )}

      {/* Screen reader description for decorative effects */}
      <span className="sr-only">
        {shouldRenderEffect('glow') ? screenReaderUtils.createAriaDescription('neon-glow') : ''}
      </span>

      {/* Ripple effects */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${ripple.x}%`,
              top: `${ripple.y}%`,
              background: `radial-gradient(circle, ${colors.ripple} 0%, transparent 70%)`
            }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>

      {/* Button content */}
      <div className="relative z-10 flex items-center justify-center space-x-2">
        {loading ? (
          <CyberpunkLoader size="sm" color={color} variant="dots" />
        ) : (
          <>
            {icon && (
              <motion.span
                animate={isClicked && !deviceCapabilities.prefersReducedMotion ? { rotate: 360 } : {}}
                transition={{ duration: 0.3 }}
              >
                {icon}
              </motion.span>
            )}
            <span>{children}</span>
          </>
        )}
      </div>

      {/* Pulsing border effect */}
      {shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion && variant !== 'ghost' && (
        <motion.div
          className={`absolute inset-0 rounded-lg border-2 ${colors.primary.includes('border-') ? colors.primary.split(' ').find(c => c.startsWith('border-')) : `border-${color === 'cyan' ? 'cyberpunk-cyan' : color === 'magenta' ? 'cyberpunk-magenta' : color === 'blue' ? 'cyberpunk-blue' : 'cyberpunk-green'}`}`}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.02, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          aria-hidden="true"
        />
      )}

      {/* Corner accents */}
      {shouldRenderEffect('animations') && !deviceCapabilities.prefersReducedMotion && (
        <>
          <motion.div
            className={`absolute top-1 left-1 w-2 h-2 border-l border-t ${color === 'cyan' ? 'border-cyberpunk-cyan' : color === 'magenta' ? 'border-cyberpunk-magenta' : color === 'blue' ? 'border-cyberpunk-blue' : 'border-cyberpunk-green'}`}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />
          <motion.div
            className={`absolute bottom-1 right-1 w-2 h-2 border-r border-b ${color === 'cyan' ? 'border-cyberpunk-cyan' : color === 'magenta' ? 'border-cyberpunk-magenta' : color === 'blue' ? 'border-cyberpunk-blue' : 'border-cyberpunk-green'}`}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.75, ease: "easeInOut" }}
            aria-hidden="true"
          />
        </>
      )}
    </motion.button>
  );
};