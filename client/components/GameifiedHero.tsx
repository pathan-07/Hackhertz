import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, ChevronDown } from 'lucide-react';
import { ResponsiveCyberpunkWrapper, useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

interface HeroProps {
  onOpenRegistration: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegistration }) => {
  const fullText = 'HackHertz';
  const deviceCapabilities = useDeviceCapabilities();

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ResponsiveCyberpunkWrapper
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyberpunk-space via-cyberpunk-dark to-cyberpunk-medium"
      enableBackgroundEffects={!deviceCapabilities.prefersReducedMotion}
      enableAnimations={!deviceCapabilities.prefersReducedMotion}
      glowIntensity={deviceCapabilities.isMobile ? 'low' : 'medium'}
    >
      {/* Responsive Animated Neon Background Grid */}
      {!deviceCapabilities.prefersReducedMotion && !deviceCapabilities.isLowEnd && (
        <div className={`absolute inset-0 ${deviceCapabilities.isMobile ? 'opacity-10' : 'opacity-20'}`}>
          <div className={`absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(0,255,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_25%,rgba(0,255,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_26%,transparent_27%,transparent_74%,rgba(0,255,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_75%,rgba(0,255,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_76%,transparent_77%,transparent)] ${deviceCapabilities.isMobile ? 'bg-[length:60px_60px]' : 'bg-[length:50px_50px]'}`}></div>
          <div className={`absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,0,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_25%,rgba(255,0,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_26%,transparent_27%,transparent_74%,rgba(255,0,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_75%,rgba(255,0,255,${deviceCapabilities.isMobile ? '0.05' : '0.1'})_76%,transparent_77%,transparent)] ${deviceCapabilities.isMobile ? 'bg-[length:60px_60px]' : 'bg-[length:50px_50px]'}`}></div>
        </div>
      )}

      {/* Responsive Floating Neon Particles */}
      {!deviceCapabilities.prefersReducedMotion && !deviceCapabilities.isLowEnd && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(deviceCapabilities.isMobile ? 6 : 12)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full ${deviceCapabilities.isMobile ? 'w-1 h-1' : 'w-2 h-2'
                } ${i % 3 === 0 ? `bg-cyberpunk-cyan ${deviceCapabilities.isMobile ? '' : 'shadow-neon-cyan'}` :
                  i % 3 === 1 ? `bg-cyberpunk-magenta ${deviceCapabilities.isMobile ? '' : 'shadow-neon-magenta'}` :
                    `bg-cyberpunk-blue ${deviceCapabilities.isMobile ? '' : 'shadow-neon-blue'}`
                } ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}`}
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              }}
              animate={{
                y: [null, deviceCapabilities.isMobile ? -20 : -30, null],
                x: [null, Math.random() * (deviceCapabilities.isMobile ? 30 : 50) - (deviceCapabilities.isMobile ? 15 : 25), null],
                opacity: [0.3, 1, 0.3],
                scale: [0.8, deviceCapabilities.isMobile ? 1.1 : 1.2, 0.8],
              }}
              transition={{
                duration: deviceCapabilities.isMobile ? 6 : 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Main Hero Content */}
      <div className="text-center z-20 relative max-w-4xl mx-auto px-4">
        <motion.div
          initial={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
          animate={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={deviceCapabilities.prefersReducedMotion ? {} : { duration: 0.8 }}
        >
          <motion.h1
            className={`font-bold font-orbitron text-white mb-6 relative animate-title-glow-blink ${deviceCapabilities.isMobile ? 'text-3xl' :
              deviceCapabilities.screenSize === 'tablet' ? 'text-4xl' :
                'text-5xl md:text-7xl'
              }`}
            initial={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            transition={deviceCapabilities.prefersReducedMotion ? {} : { delay: 0.2 }}
          >
            <span className="relative inline-block">
              <span className={`relative z-10 bg-gradient-to-r from-cyberpunk-cyan via-cyberpunk-magenta to-cyberpunk-blue bg-clip-text text-transparent`}>
                {fullText}
              </span>
            </span>
          </motion.h1>

          <motion.p
            className={`text-white mb-8 max-w-2xl mx-auto leading-relaxed font-inter ${deviceCapabilities.isMobile ? 'text-lg' :
              deviceCapabilities.screenSize === 'tablet' ? 'text-xl' :
                'text-xl md:text-2xl'
              }`}
            initial={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 0 }}
            animate={deviceCapabilities.prefersReducedMotion ? {} : { opacity: 1 }}
            transition={deviceCapabilities.prefersReducedMotion ? {} : { delay: 0.4 }}
          >
            Join us for HackHertz - an innovative 2-day hackathon where creativity meets technology
            <span className="block text-lg text-cyberpunk-cyan mt-2 font-mono">
              // Enter the digital realm
            </span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.button
              onClick={onOpenRegistration}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta text-cyberpunk-space font-bold rounded-lg overflow-hidden transition-all duration-300 flex items-center font-orbitron shadow-neon-cyan animate-pulse-glow"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyberpunk-cyan/20 to-cyberpunk-magenta/20 animate-pulse-glow"></div>
              <div className="absolute inset-0 border-2 border-cyberpunk-cyan/50 rounded-lg animate-border-glow"></div>
              <UserPlus className="h-5 w-5 mr-2 relative z-10" />
              <span className="relative z-10">INITIALIZE</span>
            </motion.button>

            <motion.button
              onClick={scrollToAbout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 border-2 border-cyberpunk-blue text-cyberpunk-blue font-bold rounded-lg hover:bg-cyberpunk-blue/10 transition-all duration-300 flex items-center font-orbitron overflow-hidden shadow-neon-blue animate-pulse-glow-slow"
            >
              <div className="absolute inset-0 border-2 border-cyberpunk-blue opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-cyberpunk-blue/5 animate-pulse-glow-slow"></div>
              <ChevronDown className="h-5 w-5 mr-2 relative z-10" />
              <span className="relative z-10">EXPLORE</span>
            </motion.button>
          </motion.div>

          {/* Cyberpunk info badges */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {[
              { text: '48:00:00 RUNTIME', color: 'cyberpunk-cyan' },
              { text: 'TEAM.SYNC()', color: 'cyberpunk-magenta' },
              { text: 'REWARDS.EXE', color: 'cyberpunk-blue' }
            ].map((badge, index) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className={`relative bg-cyberpunk-dark/30 backdrop-blur-md px-4 py-2 rounded-lg text-sm border font-mono overflow-hidden group ${badge.color === 'cyberpunk-cyan' ? 'text-cyberpunk-cyan border-cyberpunk-cyan/30' :
                  badge.color === 'cyberpunk-magenta' ? 'text-cyberpunk-magenta border-cyberpunk-magenta/30' :
                    'text-cyberpunk-blue border-cyberpunk-blue/30'
                  }`}
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${badge.color === 'cyberpunk-cyan' ? 'bg-cyberpunk-cyan/5' :
                  badge.color === 'cyberpunk-magenta' ? 'bg-cyberpunk-magenta/5' :
                    'bg-cyberpunk-blue/5'
                  }`}></div>
                <div className={`absolute inset-0 border opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300 ${badge.color === 'cyberpunk-cyan' ? 'border-cyberpunk-cyan/50' :
                  badge.color === 'cyberpunk-magenta' ? 'border-cyberpunk-magenta/50' :
                    'border-cyberpunk-blue/50'
                  }`}></div>
                <span className="relative z-10">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Matrix-style background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDBmZmZmIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] animate-pulse-slow"></div>
      </div>

      {/* Corner accent elements */}
      {!deviceCapabilities.prefersReducedMotion && (
        <>
          <div className={`absolute top-8 left-8 border-l-2 border-t-2 border-cyberpunk-cyan opacity-60 ${deviceCapabilities.isMobile ? 'w-8 h-8' : 'w-16 h-16'
            }`}></div>
          <div className={`absolute top-8 right-8 border-r-2 border-t-2 border-cyberpunk-magenta opacity-60 ${deviceCapabilities.isMobile ? 'w-8 h-8' : 'w-16 h-16'
            }`}></div>
          <div className={`absolute bottom-8 left-8 border-l-2 border-b-2 border-cyberpunk-blue opacity-60 ${deviceCapabilities.isMobile ? 'w-8 h-8' : 'w-16 h-16'
            }`}></div>
          <div className={`absolute bottom-8 right-8 border-r-2 border-b-2 border-cyberpunk-green opacity-60 ${deviceCapabilities.isMobile ? 'w-8 h-8' : 'w-16 h-16'
            }`}></div>
        </>
      )}
    </ResponsiveCyberpunkWrapper>
  );
};