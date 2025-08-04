import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Layers, Award, Zap } from 'lucide-react';

interface StatItemProps {
  value: string | number;
  label: string;
  icon: React.ReactNode;
  color: string;
  delay: number;
}

const StatItem: React.FC<StatItemProps> = ({ value, label, icon, color, delay }) => {
  const [displayValue, setDisplayValue] = useState<string | number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animated counter effect for numeric values
  useEffect(() => {
    if (typeof value === 'number') {
      setIsAnimating(true);
      let start = 0;
      const end = value;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setDisplayValue(end);
          setIsAnimating(false);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    } else {
      setDisplayValue(value);
    }
  }, [value]);

  // Get neon color based on color prop (handles both hex colors and named colors)
  const getNeonColor = (colorValue: string) => {
    // Map hex colors to cyberpunk colors
    if (colorValue === '#3b82f6') return 'text-cyberpunk-blue';
    if (colorValue === '#22c55e') return 'text-cyberpunk-green';
    if (colorValue === '#8b5cf6') return 'text-cyberpunk-magenta';
    if (colorValue === '#00ffff') return 'text-cyberpunk-cyan';
    
    // Handle named colors
    switch (colorValue) {
      case 'cyan': return 'text-cyberpunk-cyan';
      case 'magenta': return 'text-cyberpunk-magenta';
      case 'blue': return 'text-cyberpunk-blue';
      case 'green': return 'text-cyberpunk-green';
      default: return 'text-cyberpunk-cyan';
    }
  };

  const getNeonGlow = (colorValue: string) => {
    // Map hex colors to cyberpunk colors
    if (colorValue === '#3b82f6') return 'shadow-neon-blue';
    if (colorValue === '#22c55e') return 'shadow-neon-green';
    if (colorValue === '#8b5cf6') return 'shadow-neon-magenta';
    if (colorValue === '#00ffff') return 'shadow-neon-cyan';
    
    // Handle named colors
    switch (colorValue) {
      case 'cyan': return 'shadow-neon-cyan';
      case 'magenta': return 'shadow-neon-magenta';
      case 'blue': return 'shadow-neon-blue';
      case 'green': return 'shadow-neon-green';
      default: return 'shadow-neon-cyan';
    }
  };

  const getGlassmorphismVariant = (colorValue: string) => {
    // Map hex colors to cyberpunk colors
    if (colorValue === '#3b82f6') return 'glassmorphism-blue';
    if (colorValue === '#22c55e') return 'glassmorphism-green';
    if (colorValue === '#8b5cf6') return 'glassmorphism-dark';
    if (colorValue === '#00ffff') return 'glassmorphism-interactive';
    
    // Handle named colors
    switch (colorValue) {
      case 'cyan': return 'glassmorphism-interactive';
      case 'magenta': return 'glassmorphism-dark';
      case 'blue': return 'glassmorphism-blue';
      case 'green': return 'glassmorphism-green';
      default: return 'glassmorphism-interactive';
    }
  };

  const getCyberpunkColorName = (colorValue: string) => {
    // Map hex colors to cyberpunk color names for dynamic classes
    if (colorValue === '#3b82f6') return 'blue';
    if (colorValue === '#22c55e') return 'green';
    if (colorValue === '#8b5cf6') return 'magenta';
    if (colorValue === '#00ffff') return 'cyan';
    
    // Handle named colors
    switch (colorValue) {
      case 'cyan': return 'cyan';
      case 'magenta': return 'magenta';
      case 'blue': return 'blue';
      case 'green': return 'green';
      default: return 'cyan';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={`${getGlassmorphismVariant(color)} p-6 text-center group`}
      whileHover={{ scale: 1.03, y: -5 }}
      tabIndex={0}
      role="article"
      aria-label={`Statistic: ${value} ${label}`}
    >
      <div 
        className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center bg-cyberpunk-dark/50 border-2 border-cyberpunk-${getCyberpunkColorName(color)}/30 ${getNeonGlow(color)} group-hover:animate-pulse-glow transition-all duration-300`}
      >
        <div className={`${getNeonColor(color)} text-shadow-neon-md group-hover:animate-pulse-glow`}>
          {icon}
        </div>
      </div>

      <div className={`text-4xl font-bold mb-2 font-orbitron ${getNeonColor(color)} text-shadow-neon-md ${isAnimating ? 'animate-pulse-glow' : ''}`}>
        {displayValue}
      </div>

      <div className="text-cyberpunk-ghost/80 text-sm font-inter uppercase tracking-wider">
        {label}
      </div>

      {/* Decorative neon line */}
      <div className={`mt-4 h-0.5 w-12 mx-auto bg-cyberpunk-${getCyberpunkColorName(color)} ${getNeonGlow(color)} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
    </motion.div>
  );
};

interface StatsProps {
  stats: Array<{
    value: string | number;
    label: string;
    icon: 'calendar' | 'users' | 'domains' | 'price' | 'custom';
    customIcon?: React.ReactNode;
    color: string;
  }>;
}

export const Stats: React.FC<StatsProps> = ({ stats }) => {
  const getIcon = (type: string, customIcon?: React.ReactNode) => {
    switch (type) {
      case 'calendar': return <Calendar className="h-8 w-8" />;
      case 'users': return <Users className="h-8 w-8" />;
      case 'domains': return <Layers className="h-8 w-8" />;
      case 'price': return <Award className="h-8 w-8" />;
      case 'custom': return customIcon || <Zap className="h-8 w-8" />;
      default: return <Zap className="h-8 w-8" />;
    }
  };
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatItem
          key={stat.label}
          value={stat.value}
          label={stat.label}
          icon={getIcon(stat.icon, stat.customIcon)}
          color={stat.color}
          delay={index * 0.15}
        />
      ))}
    </div>
  );
};