import React from 'react';
import { motion } from 'framer-motion';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

interface ResponsiveCyberpunkButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const ResponsiveCyberpunkButton: React.FC<ResponsiveCyberpunkButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  ariaLabel
}) => {
  const deviceCapabilities = useDeviceCapabilities();

  const getVariantClasses = () => {
    const baseClasses = `
      relative font-orbitron font-semibold transition-all duration-300 
      overflow-hidden group border-2 rounded-lg
      ${deviceCapabilities.isMobile ? 'touch-friendly' : ''}
      ${deviceCapabilities.prefersReducedMotion ? 'reduced-motion-safe' : ''}
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `;

    switch (variant) {
      case 'primary':
        return `${baseClasses} 
          gradient-primary text-cyberpunk-dark 
          ${deviceCapabilities.prefersReducedMotion ? '' : 'hover:shadow-neon-cyan'}
          ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}
          border-cyberpunk-cyan/50
        `;
      case 'secondary':
        return `${baseClasses}
          bg-transparent border-cyberpunk-magenta text-cyberpunk-magenta
          ${deviceCapabilities.prefersReducedMotion ? '' : 'hover:bg-cyberpunk-magenta/10 hover:shadow-neon-magenta'}
          ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}
        `;
      case 'ghost':
        return `${baseClasses}
          bg-transparent border-cyberpunk-blue text-cyberpunk-blue
          ${deviceCapabilities.prefersReducedMotion ? '' : 'hover:bg-cyberpunk-blue/10 hover:shadow-neon-blue'}
          ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}
        `;
      default:
        return baseClasses;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return deviceCapabilities.isMobile ? 'px-4 py-2 text-sm' : 'px-3 py-2 text-sm';
      case 'lg':
        return deviceCapabilities.isMobile ? 'px-8 py-4 text-lg' : 'px-8 py-4 text-xl';
      default:
        return deviceCapabilities.isMobile ? 'px-6 py-3 text-base' : 'px-6 py-3 text-base';
    }
  };

  const getAnimationProps = () => {
    if (deviceCapabilities.prefersReducedMotion || disabled) {
      return {};
    }

    return {
      whileHover: { 
        scale: deviceCapabilities.isMobile ? 1.02 : 1.05,
        transition: { duration: 0.2 }
      },
      whileTap: { 
        scale: 0.98,
        transition: { duration: 0.1 }
      }
    };
  };

  const ButtonComponent = deviceCapabilities.prefersReducedMotion ? 'button' : motion.button;

  return (
    <ButtonComponent
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`
        ${getVariantClasses()}
        ${getSizeClasses()}
        ${className}
      `}
      aria-label={ariaLabel}
      disabled={disabled}
      {...getAnimationProps()}
    >
      {/* Background glow effect */}
      {!deviceCapabilities.prefersReducedMotion && !disabled && (
        <div className={`
          absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300
          ${variant === 'primary' ? 'bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta' :
            variant === 'secondary' ? 'bg-cyberpunk-magenta' :
            'bg-cyberpunk-blue'}
        `} />
      )}

      {/* Neon sweep effect */}
      {!deviceCapabilities.prefersReducedMotion && !disabled && (
        <motion.div
          className={`
            absolute inset-0 bg-gradient-to-r from-transparent to-transparent opacity-0
            ${variant === 'primary' ? 'via-cyberpunk-cyan/30' :
              variant === 'secondary' ? 'via-cyberpunk-magenta/30' :
              'via-cyberpunk-blue/30'}
          `}
          initial={{ x: '-100%', opacity: 0 }}
          whileHover={{ 
            x: '100%', 
            opacity: [0, 1, 0],
            transition: { duration: 0.6, ease: "easeInOut" }
          }}
        />
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>

      {/* Focus ring for accessibility */}
      <div className={`
        absolute inset-0 rounded-lg opacity-0 transition-opacity duration-200
        focus-visible:opacity-100 pointer-events-none
        ${variant === 'primary' ? 'ring-2 ring-cyberpunk-cyan ring-offset-2 ring-offset-cyberpunk-space' :
          variant === 'secondary' ? 'ring-2 ring-cyberpunk-magenta ring-offset-2 ring-offset-cyberpunk-space' :
          'ring-2 ring-cyberpunk-blue ring-offset-2 ring-offset-cyberpunk-space'}
      `} />
    </ButtonComponent>
  );
};

// Specialized button variants
export const CyberpunkPrimaryButton: React.FC<Omit<ResponsiveCyberpunkButtonProps, 'variant'>> = (props) => (
  <ResponsiveCyberpunkButton {...props} variant="primary" />
);

export const CyberpunkSecondaryButton: React.FC<Omit<ResponsiveCyberpunkButtonProps, 'variant'>> = (props) => (
  <ResponsiveCyberpunkButton {...props} variant="secondary" />
);

export const CyberpunkGhostButton: React.FC<Omit<ResponsiveCyberpunkButtonProps, 'variant'>> = (props) => (
  <ResponsiveCyberpunkButton {...props} variant="ghost" />
);