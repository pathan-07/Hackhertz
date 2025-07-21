import React from 'react';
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="glassmorphism-dark p-6 text-center border border-white/10"
    >
      <div 
        className="mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center bg-white/10"
      >
        <div className="text-white">
          {icon}
        </div>
      </div>

      <div className="text-3xl font-bold mb-2 text-white">
        {value}
      </div>

      <div className="text-white/70 text-sm">
        {label}
      </div>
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
      case 'calendar': return <Calendar className="h-6 w-6" />;
      case 'users': return <Users className="h-6 w-6" />;
      case 'domains': return <Layers className="h-6 w-6" />;
      case 'price': return <Award className="h-6 w-6" />;
      case 'custom': return customIcon || <Zap className="h-6 w-6" />;
      default: return <Zap className="h-6 w-6" />;
    }
  };
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatItem
          key={stat.label}
          value={stat.value}
          label={stat.label}
          icon={getIcon(stat.icon, stat.customIcon)}
          color={stat.color}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
};