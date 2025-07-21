import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Zap } from 'lucide-react';

interface InteractiveCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  emoji: string;
  color: string;
  index: number;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  title,
  description,
  icon,
  emoji,
  color,
  index
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);

  const handleClick = () => {
    setIsClicked(true);
    
    // Generate sparkle effects
    const newSparkles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setSparkles(newSparkles);

    setTimeout(() => {
      setIsClicked(false);
      setSparkles([]);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.2, 
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -15, 
        rotateX: 5,
        rotateY: 5,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleClick}
      className="relative cursor-pointer perspective-1000"
    >
      <div className={`glassmorphism-dark p-8 text-center hover:bg-white/20 transition-all duration-500 relative overflow-hidden border-2 ${isClicked ? 'border-yellow-400' : 'border-white/20'}`}>
        
        {/* Sparkle effects */}
        <AnimatePresence>
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              initial={{ scale: 0, opacity: 1, rotate: 0 }}
              animate={{ 
                scale: [0, 1, 0], 
                opacity: [1, 1, 0],
                rotate: 360,
                x: (sparkle.x - 50) * 2,
                y: (sparkle.y - 50) * 2
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute pointer-events-none"
              style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%` }}
            >
              <Sparkles className="h-4 w-4 text-yellow-400" />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Animated background glow */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 transition-opacity duration-300`}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
        />

        {/* Floating emoji */}
        <motion.div 
          className="text-8xl mb-6 relative"
          animate={{ 
            y: isHovered ? [-5, 5, -5] : [0],
            rotate: isHovered ? [0, 5, -5, 0] : [0],
            scale: isClicked ? [1, 1.2, 1] : [1]
          }}
          transition={{ 
            duration: isHovered ? 2 : 0.5,
            repeat: isHovered ? Infinity : 0,
            type: "easeInOut"
          }}
        >
          {emoji}
          
          {/* Particle trail */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-2 -right-2"
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1, 0],
                      x: Math.random() * 20 - 10,
                      y: Math.random() * 20 - 10,
                    }}
                    transition={{ 
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Title with typewriter effect */}
        <motion.h3 
          className="text-2xl font-semibold text-white mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.3 + 0.5 }}
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 + 0.5 + i * 0.05 }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h3>

        {/* Description with reveal animation */}
        <motion.p 
          className="text-white/70 leading-relaxed"
          initial={{ opacity: 0, height: 0 }}
          whileInView={{ opacity: 1, height: 'auto' }}
          transition={{ delay: index * 0.3 + 0.8, duration: 0.5 }}
        >
          {description}
        </motion.p>

        {/* Interactive progress bar */}
        <motion.div 
          className="mt-6 h-1 bg-white/20 rounded-full overflow-hidden"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: index * 0.3 + 1, duration: 0.8 }}
        >
          <motion.div 
            className={`h-full bg-gradient-to-r ${color}`}
            initial={{ x: '-100%' }}
            animate={{ x: isHovered ? '0%' : '-100%' }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Hover indicator */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-4 right-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Star className="h-5 w-5 text-yellow-400" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Click ripple effect */}
        <AnimatePresence>
          {isClicked && (
            <motion.div
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-white/20 rounded-2xl pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <motion.div
            className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-white/30"
            animate={{ 
              borderColor: isHovered ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)' 
            }}
          />
          <motion.div
            className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-white/30"
            animate={{ 
              borderColor: isHovered ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)' 
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};