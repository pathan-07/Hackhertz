import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

// Hover glow effect hook
export const useCyberpunkHover = (color: 'cyan' | 'magenta' | 'blue' | 'green' = 'cyan') => {
  const [isHovered, setIsHovered] = useState(false);
  const deviceCapabilities = useDeviceCapabilities();

  const glowColors = {
    cyan: 'rgba(0, 255, 255, 0.4)',
    magenta: 'rgba(255, 0, 255, 0.4)',
    blue: 'rgba(0, 128, 255, 0.4)',
    green: 'rgba(0, 255, 65, 0.4)'
  };

  const hoverProps = deviceCapabilities.prefersReducedMotion ? {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false)
  } : {
    whileHover: { 
      scale: 1.02,
      boxShadow: `0 0 20px ${glowColors[color]}, 0 0 40px ${glowColors[color]}`,
      transition: { duration: 0.3 }
    },
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false)
  };

  return { isHovered, hoverProps };
};

// Click ripple effect component
interface CyberpunkRippleProps {
  children: React.ReactNode;
  color?: 'cyan' | 'magenta' | 'blue' | 'green';
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const CyberpunkRipple: React.FC<CyberpunkRippleProps> = ({
  children,
  color = 'cyan',
  className = '',
  onClick
}) => {
  const [ripples, setRipples] = useState<Array<{id: number, x: number, y: number}>>([]);
  const deviceCapabilities = useDeviceCapabilities();
  const ref = useRef<HTMLDivElement>(null);

  const rippleColors = {
    cyan: 'rgba(0, 255, 255, 0.6)',
    magenta: 'rgba(255, 0, 255, 0.6)',
    blue: 'rgba(0, 128, 255, 0.6)',
    green: 'rgba(0, 255, 65, 0.6)'
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) onClick(e);
    
    if (deviceCapabilities.prefersReducedMotion || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newRipple = { id: Date.now(), x, y };
    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden cursor-pointer ${className}`}
      onClick={handleClick}
    >
      {children}
      
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${ripple.x}%`,
            top: `${ripple.y}%`,
            background: `radial-gradient(circle, ${rippleColors[color]} 0%, transparent 70%)`
          }}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};

// Magnetic attraction effect
interface CyberpunkMagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const CyberpunkMagnetic: React.FC<CyberpunkMagneticProps> = ({
  children,
  strength = 0.3,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const deviceCapabilities = useDeviceCapabilities();

  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);

  useEffect(() => {
    if (deviceCapabilities.prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      x.set(deltaX);
      y.set(deltaY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    const element = ref.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [x, y, strength, deviceCapabilities.prefersReducedMotion]);

  if (deviceCapabilities.prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ 
        x, 
        y, 
        rotateX, 
        rotateY,
        transformStyle: 'preserve-3d'
      }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
    >
      {children}
    </motion.div>
  );
};

// Parallax scroll effect
interface CyberpunkParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export const CyberpunkParallax: React.FC<CyberpunkParallaxProps> = ({
  children,
  speed = 0.5,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const deviceCapabilities = useDeviceCapabilities();

  useEffect(() => {
    if (deviceCapabilities.prefersReducedMotion) return;

    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * speed;

      y.set(rate);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, y, deviceCapabilities.prefersReducedMotion]);

  if (deviceCapabilities.prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y }}
    >
      {children}
    </motion.div>
  );
};

// Glitch text effect
interface CyberpunkGlitchTextProps {
  children: string;
  trigger?: 'hover' | 'always' | 'click';
  className?: string;
}

export const CyberpunkGlitchText: React.FC<CyberpunkGlitchTextProps> = ({
  children,
  trigger = 'hover',
  className = ''
}) => {
  const [isGlitching, setIsGlitching] = useState(trigger === 'always');
  const [glitchText, setGlitchText] = useState(children);
  const deviceCapabilities = useDeviceCapabilities();

  const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  useEffect(() => {
    if (!isGlitching || deviceCapabilities.prefersReducedMotion) return;

    const interval = setInterval(() => {
      const newText = children
        .split('')
        .map(char => 
          Math.random() < 0.1 
            ? glitchChars[Math.floor(Math.random() * glitchChars.length)]
            : char
        )
        .join('');
      
      setGlitchText(newText);

      setTimeout(() => setGlitchText(children), 50);
    }, 100);

    return () => clearInterval(interval);
  }, [isGlitching, children, deviceCapabilities.prefersReducedMotion]);

  const handleInteraction = () => {
    if (trigger === 'click') {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 1000);
    }
  };

  const interactionProps = trigger === 'hover' ? {
    onMouseEnter: () => setIsGlitching(true),
    onMouseLeave: () => setIsGlitching(false)
  } : trigger === 'click' ? {
    onClick: handleInteraction
  } : {};

  return (
    <motion.span
      className={`inline-block ${className}`}
      {...interactionProps}
      animate={isGlitching && !deviceCapabilities.prefersReducedMotion ? {
        x: [0, -1, 1, 0],
        textShadow: [
          '0 0 0 transparent',
          '2px 0 0 #ff00ff, -2px 0 0 #00ffff',
          '0 0 0 transparent'
        ]
      } : {}}
      transition={{ duration: 0.1, repeat: isGlitching ? Infinity : 0 }}
    >
      {glitchText}
    </motion.span>
  );
};

// Floating action button with micro-interactions
interface CyberpunkFABProps {
  children: React.ReactNode;
  onClick?: () => void;
  color?: 'cyan' | 'magenta' | 'blue' | 'green';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const CyberpunkFAB: React.FC<CyberpunkFABProps> = ({
  children,
  onClick,
  color = 'cyan',
  size = 'md',
  className = ''
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const deviceCapabilities = useDeviceCapabilities();
  const controls = useAnimation();

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  };

  const colorClasses = {
    cyan: 'bg-cyberpunk-cyan text-cyberpunk-dark shadow-neon-cyan',
    magenta: 'bg-cyberpunk-magenta text-cyberpunk-dark shadow-neon-magenta',
    blue: 'bg-cyberpunk-blue text-cyberpunk-ghost shadow-neon-blue',
    green: 'bg-cyberpunk-green text-cyberpunk-dark shadow-neon-green'
  };

  const handleClick = async () => {
    if (!onClick) return;

    setIsPressed(true);
    
    if (!deviceCapabilities.prefersReducedMotion) {
      await controls.start({
        scale: [1, 0.9, 1.1, 1],
        rotate: [0, -5, 5, 0],
        transition: { duration: 0.3 }
      });
    }

    onClick();
    setIsPressed(false);
  };

  return (
    <motion.button
      className={`
        fixed bottom-6 right-6 rounded-full flex items-center justify-center
        ${sizeClasses[size]} ${colorClasses[color]}
        ${deviceCapabilities.prefersReducedMotion ? '' : 'animate-pulse-glow-slow'}
        transition-all duration-300 z-50
        ${className}
      `}
      onClick={handleClick}
      animate={controls}
      whileHover={deviceCapabilities.prefersReducedMotion ? {} : { 
        scale: 1.1,
        boxShadow: `0 0 30px ${color === 'cyan' ? '#00ffff' : color === 'magenta' ? '#ff00ff' : color === 'blue' ? '#0080ff' : '#00ff41'}`
      }}
      whileTap={deviceCapabilities.prefersReducedMotion ? {} : { scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <motion.div
        animate={isPressed && !deviceCapabilities.prefersReducedMotion ? { rotate: 360 } : {}}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.div>

      {/* Pulsing ring effect */}
      {!deviceCapabilities.prefersReducedMotion && (
        <motion.div
          className={`absolute inset-0 rounded-full border-2 ${
            color === 'cyan' ? 'border-cyberpunk-cyan' :
            color === 'magenta' ? 'border-cyberpunk-magenta' :
            color === 'blue' ? 'border-cyberpunk-blue' :
            'border-cyberpunk-green'
          }`}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 0, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </motion.button>
  );
};