import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Gift, Award, UserPlus, Star, Zap, Crown } from 'lucide-react';

interface PrizesProps {
  onOpenRegistration?: () => void;
}

export const Prizes: React.FC<PrizesProps> = ({ onOpenRegistration }) => {
  const prizes = [
    {
      title: "1st Prize",
      icon: <Crown className="h-12 w-12" />,
      neonColor: "cyan",
      glassmorphism: "glassmorphism-pulse",
      description: "The winning team will receive amazing rewards and recognition!",
      details: [
        "Cash Prize (TBD)",
        "Winner Certificates",
        "Exclusive Swag Kits",
        "Internship Opportunities"
      ]
    },
    {
      title: "2nd Prize",
      icon: <Trophy className="h-12 w-12" />,
      neonColor: "blue",
      glassmorphism: "glassmorphism-blue",
      description: "Runner-up teams will be rewarded for their outstanding efforts!",
      details: [
        "Cash Prize (TBD)",
        "Runner-up Certificates",
        "Tech Gadgets",
        "Special Recognition"
      ]
    },
    {
      title: "Special Awards",
      icon: <Star className="h-12 w-12" />,
      neonColor: "magenta",
      glassmorphism: "glassmorphism-dark",
      description: "Special category winners will receive unique prizes!",
      details: [
        "Most Innovative Solution",
        "Best Technical Implementation",
        "Best UI/UX Design",
        "People's Choice Award"
      ]
    }
  ];

  const getNeonColor = (colorName: string) => {
    switch (colorName) {
      case 'cyan': return 'text-cyberpunk-cyan';
      case 'magenta': return 'text-cyberpunk-magenta';
      case 'blue': return 'text-cyberpunk-blue';
      case 'green': return 'text-cyberpunk-green';
      default: return 'text-cyberpunk-cyan';
    }
  };

  const getNeonGlow = (colorName: string) => {
    switch (colorName) {
      case 'cyan': return 'shadow-neon-cyan';
      case 'magenta': return 'shadow-neon-magenta';
      case 'blue': return 'shadow-neon-blue';
      case 'green': return 'shadow-neon-green';
      default: return 'shadow-neon-cyan';
    }
  };

  const getNeonBorder = (colorName: string) => {
    switch (colorName) {
      case 'cyan': return 'border-cyberpunk-cyan/30';
      case 'magenta': return 'border-cyberpunk-magenta/30';
      case 'blue': return 'border-cyberpunk-blue/30';
      case 'green': return 'border-cyberpunk-green/30';
      default: return 'border-cyberpunk-cyan/30';
    }
  };

  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-8">
        {prizes.map((prize, index) => (
          <motion.div
            key={prize.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className={`${prize.glassmorphism} p-8 text-center group relative overflow-hidden`}
            whileHover={{ scale: 1.03, y: -8 }}
            tabIndex={0}
            role="article"
            aria-label={`Prize information: ${prize.title}`}
          >
            {/* Decorative corner elements */}
            <div className={`absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 ${getNeonBorder(prize.neonColor)} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className={`absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 ${getNeonBorder(prize.neonColor)} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className={`absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 ${getNeonBorder(prize.neonColor)} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className={`absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 ${getNeonBorder(prize.neonColor)} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

            <div className={`mx-auto mb-6 w-24 h-24 rounded-full flex items-center justify-center bg-cyberpunk-dark/50 border-2 ${getNeonBorder(prize.neonColor)} ${getNeonGlow(prize.neonColor)} group-hover:animate-pulse-glow transition-all duration-300`}>
              <div className={`${getNeonColor(prize.neonColor)} text-shadow-neon-md group-hover:animate-pulse-glow`}>
                {prize.icon}
              </div>
            </div>

            <h3 className={`text-3xl font-bold mb-4 font-orbitron ${getNeonColor(prize.neonColor)} text-shadow-neon-md group-hover:animate-text-glow`}>
              {prize.title}
            </h3>

            <p className="text-cyberpunk-ghost/80 mb-6 font-inter leading-relaxed">
              {prize.description}
            </p>

            <div className={`pt-6 mt-6 border-t border-cyberpunk-${prize.neonColor}/20`}>
              <ul className="space-y-3 text-left">
                {prize.details.map((detail, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + i * 0.1 }}
                    className="flex items-center text-cyberpunk-ghost/90 text-sm font-inter"
                  >
                    <Zap className={`w-3 h-3 ${getNeonColor(prize.neonColor)} mr-3 flex-shrink-0 text-shadow-neon-sm`} />
                    <span>{detail}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Animated glow effect on hover */}
            <div className={`absolute inset-0 bg-gradient-to-r from-cyberpunk-${prize.neonColor}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
          </motion.div>
        ))}
      </div>
      
      {onOpenRegistration && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.button
            onClick={onOpenRegistration}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-10 py-4 bg-transparent border-2 border-cyberpunk-cyan text-cyberpunk-cyan font-orbitron font-semibold rounded-lg hover:bg-cyberpunk-cyan hover:text-cyberpunk-dark transition-all duration-300 shadow-neon-cyan hover:shadow-neon-lg flex items-center group overflow-hidden"
          >
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-cyberpunk-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <UserPlus className="h-5 w-5 mr-3 relative z-10 group-hover:animate-pulse-glow" />
            <span className="relative z-10 uppercase tracking-wider text-shadow-neon-sm group-hover:text-shadow-none">
              Register Now to Win
            </span>

            {/* Animated border effect */}
            <div className="absolute inset-0 border-2 border-cyberpunk-cyan/50 rounded-lg opacity-0 group-hover:opacity-100 animate-pulse-glow" />
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};