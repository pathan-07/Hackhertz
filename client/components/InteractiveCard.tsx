import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Zap } from 'lucide-react';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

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
  const deviceCapabilities = useDeviceCapabilities();

  const handleClick = () => {
    setIsClicked(true);
    
    // Generate sparkle effects only if animations are enabled
    if (!deviceCapabilities.prefersReducedMotion) {
      const sparkleCount = deviceCapabilities.isMobile ? 4 : 8;
      const newSparkles = Array.from({ length: sparkleCount }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setSparkles(newSparkles);
    }

    setTimeout(() => {
      setIsClicked(false);
      setSparkles([]);
    }, deviceCapabilities.prefersReducedMotion ? 100 : 1000);
  };

  // Map color gradients to cyberpunk neon colors
  const getCyberpunkColor = (colorGradient: string) => {
    if (colorGradient.includes('blue') && colorGradient.includes('purple')) {
      return {
        borderColor: 'border-cyberpunk-cyan',
        glowColor: 'shadow-neon-cyan',
        textColor: 'text-cyberpunk-cyan',
        bgGradient: 'from-cyberpunk-cyan/20 to-cyberpunk-magenta/20'
      };
    } else if (colorGradient.includes('green') && colorGradient.includes('blue')) {
      return {
        borderColor: 'border-cyberpunk-green',
        glowColor: 'shadow-neon-green',
        textColor: 'text-cyberpunk-green',
        bgGradient: 'from-cyberpunk-green/20 to-cyberpunk-blue/20'
      };
    }
    // Default fallback
    return {
      borderColor: 'border-cyberpunk-magenta',
      glowColor: 'shadow-neon-magenta',
      textColor: 'text-cyberpunk-magenta',
      bgGradient: 'from-cyberpunk-magenta/20 to-cyberpunk-blue/20'
    };
  };

  const cyberpunkColors = getCyberpunkColor(color);

  return (
    <motion.div
      initial={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 0, y: 50, rotateX: -15 }}
      whileInView={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={deviceCapabilities.prefersReducedMotion ? {} : { 
        delay: index * 0.2, 
        duration: deviceCapabilities.isMobile ? 0.8 : 0.6,
        type: "spring",
        stiffness: 100
      }}
      whileHover={deviceCapabilities.prefersReducedMotion ? {} : { 
        y: deviceCapabilities.isMobile ? -4 : -8, 
        scale: deviceCapabilities.isMobile ? 1.02 : 1.03,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={deviceCapabilities.prefersReducedMotion ? {} : { scale: 0.98 }}
      onHoverStart={() => !deviceCapabilities.isMobile && setIsHovered(true)}
      onHoverEnd={() => !deviceCapabilities.isMobile && setIsHovered(false)}
      onTouchStart={() => deviceCapabilities.isMobile && setIsHovered(true)}
      onTouchEnd={() => deviceCapabilities.isMobile && setTimeout(() => setIsHovered(false), 150)}
      onClick={handleClick}
      className={`relative cursor-pointer ${deviceCapabilities.prefersReducedMotion ? '' : 'perspective-1000'} ${deviceCapabilities.isMobile ? 'touch-friendly' : ''}`}
    >
      <div 
        className={`
          relative text-center transition-all duration-500 overflow-hidden
          bg-cyberpunk-dark/40 rounded-2xl
          border-2 ${cyberpunkColors.borderColor}/30
          ${deviceCapabilities.isMobile ? 'p-6' : 'p-8'}
          ${deviceCapabilities.supportsBackdropFilter ? 'backdrop-blur-xl' : 'bg-cyberpunk-dark/80'}
          ${deviceCapabilities.prefersReducedMotion ? 'shadow-lg' : 
            isHovered ? `${cyberpunkColors.glowColor} ${cyberpunkColors.borderColor}/60` : 'shadow-lg'}
          ${deviceCapabilities.prefersReducedMotion ? '' :
            isClicked ? `${cyberpunkColors.glowColor} ${cyberpunkColors.borderColor}` : ''}
          ${deviceCapabilities.prefersReducedMotion ? '' : `hover:${cyberpunkColors.glowColor}`}
          ${deviceCapabilities.prefersReducedMotion ? '' : `hover:${cyberpunkColors.borderColor}/60`}
          hover:bg-cyberpunk-dark/60
          ${deviceCapabilities.isMobile ? 'cyberpunk-responsive neon-responsive' : ''}
        `}
        tabIndex={0}
        role="button"
        aria-label={`Interactive card: ${title}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        {/* Animated neon border sweep */}
        <motion.div
          className={`absolute inset-0 rounded-2xl border-2 ${cyberpunkColors.borderColor}/0`}
          animate={{
            borderColor: isHovered 
              ? `rgba(${cyberpunkColors.borderColor.includes('cyan') ? '0, 255, 255' : cyberpunkColors.borderColor.includes('green') ? '0, 255, 65' : '255, 0, 255'}, 0.8)`
              : `rgba(${cyberpunkColors.borderColor.includes('cyan') ? '0, 255, 255' : cyberpunkColors.borderColor.includes('green') ? '0, 255, 65' : '255, 0, 255'}, 0.3)`
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Cyberpunk background gradient overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${cyberpunkColors.bgGradient} opacity-0 rounded-2xl`}
          animate={{ opacity: isHovered ? 0.15 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Neon sweep effect */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r from-transparent via-${cyberpunkColors.textColor}/20 to-transparent`}
          initial={{ x: '-100%' }}
          animate={{ x: isHovered ? '100%' : '-100%' }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
        {/* Enhanced cyberpunk sparkle effects */}
        <AnimatePresence>
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              initial={{ scale: 0, opacity: 1, rotate: 0 }}
              animate={{ 
                scale: [0, 1.2, 0], 
                opacity: [1, 1, 0],
                rotate: 360,
                x: (sparkle.x - 50) * 2,
                y: (sparkle.y - 50) * 2
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute pointer-events-none z-10"
              style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%` }}
            >
              <Sparkles className={`h-4 w-4 ${cyberpunkColors.textColor} drop-shadow-lg`} />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Pulsing corner accents */}
        <motion.div
          className={`absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 ${cyberpunkColors.borderColor}/40 rounded-tl-lg`}
          animate={{ 
            borderColor: isHovered 
              ? `rgba(${cyberpunkColors.borderColor.includes('cyan') ? '0, 255, 255' : cyberpunkColors.borderColor.includes('green') ? '0, 255, 65' : '255, 0, 255'}, 0.8)`
              : `rgba(${cyberpunkColors.borderColor.includes('cyan') ? '0, 255, 255' : cyberpunkColors.borderColor.includes('green') ? '0, 255, 65' : '255, 0, 255'}, 0.4)`
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className={`absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 ${cyberpunkColors.borderColor}/40 rounded-br-lg`}
          animate={{ 
            borderColor: isHovered 
              ? `rgba(${cyberpunkColors.borderColor.includes('cyan') ? '0, 255, 255' : cyberpunkColors.borderColor.includes('green') ? '0, 255, 65' : '255, 0, 255'}, 0.8)`
              : `rgba(${cyberpunkColors.borderColor.includes('cyan') ? '0, 255, 255' : cyberpunkColors.borderColor.includes('green') ? '0, 255, 65' : '255, 0, 255'}, 0.4)`
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Enhanced floating emoji with cyberpunk glow */}
        <motion.div 
          className="text-8xl mb-6 relative z-10"
          animate={{ 
            y: isHovered ? [-8, 8, -8] : [0],
            rotate: isHovered ? [0, 3, -3, 0] : [0],
            scale: isClicked ? [1, 1.3, 1] : isHovered ? 1.1 : 1
          }}
          transition={{ 
            duration: isHovered ? 3 : 0.5,
            repeat: isHovered ? Infinity : 0,
            ease: "easeInOut"
          }}
          style={{
            filter: isHovered 
              ? `drop-shadow(0 0 10px ${cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff'})`
              : 'none'
          }}
        >
          {emoji}
          
          {/* Enhanced cyberpunk particle trail */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-4 -right-4"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
                    animate={{ 
                      scale: [0, 1.5, 0],
                      x: (Math.random() - 0.5) * 40,
                      y: (Math.random() - 0.5) * 40,
                      opacity: [0, 1, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeOut"
                    }}
                    className={`absolute w-1 h-1 ${cyberpunkColors.textColor} rounded-full`}
                    style={{
                      boxShadow: `0 0 6px ${cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff'}`
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Enhanced title with cyberpunk glow effect */}
        <motion.h3 
          className={`text-2xl font-orbitron font-bold text-cyberpunk-ghost mb-4 relative z-10`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: index * 0.3 + 0.5 }}
          style={{
            textShadow: isHovered 
              ? `0 0 10px ${cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff'}, 0 0 20px ${cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff'}`
              : '0 0 5px rgba(255, 255, 255, 0.3)'
          }}
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 + 0.5 + i * 0.05 }}
              className="inline-block"
              animate={{
                color: isHovered 
                  ? (cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff')
                  : '#f8fafc'
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h3>

        {/* Enhanced description with cyberpunk styling */}
        <motion.p 
          className="text-cyberpunk-ghost/80 leading-relaxed font-inter relative z-10"
          initial={{ opacity: 0, height: 0 }}
          whileInView={{ opacity: 1, height: 'auto' }}
          transition={{ delay: index * 0.3 + 0.8, duration: 0.5 }}
          animate={{
            color: isHovered ? '#f8fafc' : 'rgba(248, 250, 252, 0.8)'
          }}
        >
          {description}
        </motion.p>

        {/* Enhanced cyberpunk progress bar */}
        <motion.div 
          className={`mt-6 h-2 bg-cyberpunk-dark/60 rounded-full overflow-hidden border border-${cyberpunkColors.borderColor}/20 relative z-10`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: index * 0.3 + 1, duration: 0.8 }}
        >
          <motion.div 
            className={`h-full bg-gradient-to-r ${cyberpunkColors.bgGradient.replace('/20', '')} relative`}
            initial={{ x: '-100%' }}
            animate={{ x: isHovered ? '0%' : '-100%' }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              boxShadow: isHovered 
                ? `0 0 10px ${cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff'}`
                : 'none'
            }}
          />
          {/* Pulsing glow effect on progress bar */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${cyberpunkColors.bgGradient.replace('/20', '/40')}`}
            animate={{
              opacity: isHovered ? [0.3, 0.7, 0.3] : 0
            }}
            transition={{
              duration: 2,
              repeat: isHovered ? Infinity : 0,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Enhanced cyberpunk hover indicator */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-4 right-4 z-10"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Star 
                  className={`h-6 w-6 ${cyberpunkColors.textColor}`}
                  style={{
                    filter: `drop-shadow(0 0 8px ${cyberpunkColors.borderColor.includes('cyan') ? '#00ffff' : cyberpunkColors.borderColor.includes('green') ? '#00ff41' : '#ff00ff'})`
                  }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enhanced cyberpunk click ripple effect */}
        <AnimatePresence>
          {isClicked && (
            <motion.div
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: 5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`absolute inset-0 rounded-2xl pointer-events-none z-20`}
              style={{
                background: `radial-gradient(circle, ${cyberpunkColors.borderColor.includes('cyan') ? 'rgba(0, 255, 255, 0.3)' : cyberpunkColors.borderColor.includes('green') ? 'rgba(0, 255, 65, 0.3)' : 'rgba(255, 0, 255, 0.3)'} 0%, transparent 70%)`
              }}
            />
          )}
        </AnimatePresence>

        {/* Pulsing data stream lines */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-5"
          animate={{
            opacity: isHovered ? 0.6 : 0
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Horizontal data lines */}
          <motion.div
            className={`absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-${cyberpunkColors.textColor}/40 to-transparent`}
            animate={{
              scaleX: isHovered ? [0, 1, 0] : 0
            }}
            transition={{
              duration: 2,
              repeat: isHovered ? Infinity : 0,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className={`absolute bottom-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-${cyberpunkColors.textColor}/40 to-transparent`}
            animate={{
              scaleX: isHovered ? [0, 1, 0] : 0
            }}
            transition={{
              duration: 2,
              repeat: isHovered ? Infinity : 0,
              delay: 1,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};