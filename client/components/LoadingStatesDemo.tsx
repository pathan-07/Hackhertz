import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Zap, Heart, Star } from 'lucide-react';
import { CyberpunkLoader } from './CyberpunkLoader';
import { CyberpunkButton } from './CyberpunkButton';
import { CyberpunkSkeleton, CyberpunkSkeletonCard, CyberpunkSkeletonText } from './CyberpunkSkeleton';
import { CyberpunkTransition, CyberpunkPageTransition } from './CyberpunkTransition';
import { 
  CyberpunkRipple, 
  CyberpunkMagnetic, 
  CyberpunkGlitchText, 
  CyberpunkFAB,
  useCyberpunkHover 
} from './CyberpunkMicroInteractions';
import { useDeviceCapabilities } from './ResponsiveCyberpunkWrapper';

export const LoadingStatesDemo: React.FC = () => {
  const [showTransition, setShowTransition] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const deviceCapabilities = useDeviceCapabilities();
  const { isHovered, hoverProps } = useCyberpunkHover('cyan');

  const handleAsyncAction = async () => {
    setButtonLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setButtonLoading(false);
  };

  const togglePageLoading = () => {
    setIsLoading(!isLoading);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyberpunk-space via-cyberpunk-dark to-cyberpunk-medium p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-orbitron font-bold text-cyberpunk-ghost">
            <CyberpunkGlitchText trigger="hover">
              Loading States & Micro-Interactions
            </CyberpunkGlitchText>
          </h1>
          <p className="text-cyberpunk-muted text-lg">
            Cyberpunk-themed loading animations and interactive elements
          </p>
        </motion.div>

        {/* Page Transition Demo */}
        <section className="glassmorphism p-8 space-y-6">
          <h2 className="text-2xl font-orbitron font-semibold text-cyberpunk-cyan">
            Page Transitions
          </h2>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberpunkButton
              onClick={togglePageLoading}
              color="cyan"
              icon={isLoading ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            >
              {isLoading ? 'Stop Loading' : 'Show Loading'}
            </CyberpunkButton>
            
            <CyberpunkButton
              onClick={() => setShowTransition(!showTransition)}
              variant="secondary"
              color="magenta"
              icon={<RotateCcw className="w-4 h-4" />}
            >
              Toggle Transition
            </CyberpunkButton>
          </div>

          <CyberpunkPageTransition isLoading={isLoading}>
            <div className="glassmorphism-dark p-6 rounded-lg">
              <h3 className="text-xl font-orbitron text-cyberpunk-magenta mb-4">
                Sample Content
              </h3>
              <p className="text-cyberpunk-ghost/80">
                This content demonstrates page transitions with cyberpunk styling.
                The loading state shows a futuristic spinner with neon effects.
              </p>
            </div>
          </CyberpunkPageTransition>
        </section>

        {/* Loaders Demo */}
        <section className="glassmorphism p-8 space-y-6">
          <h2 className="text-2xl font-orbitron font-semibold text-cyberpunk-cyan">
            Loading Animations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Pulse Loader */}
            <div className="text-center space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Pulse</h3>
              <div className="flex justify-center">
                <CyberpunkLoader variant="pulse" color="cyan" size="lg" />
              </div>
            </div>

            {/* Dots Loader */}
            <div className="text-center space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Dots</h3>
              <div className="flex justify-center">
                <CyberpunkLoader variant="dots" color="magenta" size="md" />
              </div>
            </div>

            {/* Circuit Loader */}
            <div className="text-center space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Circuit</h3>
              <div className="flex justify-center">
                <CyberpunkLoader variant="circuit" color="blue" size="lg" />
              </div>
            </div>

            {/* Matrix Loader */}
            <div className="text-center space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Matrix</h3>
              <div className="flex justify-center">
                <CyberpunkLoader variant="matrix" color="green" size="lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Button States Demo */}
        <section className="glassmorphism p-8 space-y-6">
          <h2 className="text-2xl font-orbitron font-semibold text-cyberpunk-cyan">
            Interactive Buttons
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Loading Button */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Loading State</h3>
              <CyberpunkButton
                onClick={handleAsyncAction}
                loading={buttonLoading}
                color="cyan"
                icon={<Zap className="w-4 h-4" />}
              >
                {buttonLoading ? 'Processing...' : 'Start Process'}
              </CyberpunkButton>
            </div>

            {/* Different Variants */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Variants</h3>
              <div className="space-y-2">
                <CyberpunkButton variant="primary" color="magenta" size="sm">
                  Primary
                </CyberpunkButton>
                <CyberpunkButton variant="secondary" color="blue" size="sm">
                  Secondary
                </CyberpunkButton>
                <CyberpunkButton variant="ghost" color="green" size="sm">
                  Ghost
                </CyberpunkButton>
              </div>
            </div>

            {/* Disabled State */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Disabled</h3>
              <CyberpunkButton disabled color="cyan">
                Disabled Button
              </CyberpunkButton>
            </div>
          </div>
        </section>

        {/* Skeleton Loading Demo */}
        <section className="glassmorphism p-8 space-y-6">
          <h2 className="text-2xl font-orbitron font-semibold text-cyberpunk-cyan">
            Skeleton Screens
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card Skeleton */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Card Skeleton</h3>
              <CyberpunkSkeletonCard color="cyan" />
            </div>

            {/* Text Skeleton */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Text Skeleton</h3>
              <div className="glassmorphism-dark p-6 rounded-lg space-y-4">
                <CyberpunkSkeleton variant="custom" width="60%" height="32px" color="magenta" />
                <CyberpunkSkeletonText lines={4} color="blue" />
                <div className="flex space-x-4">
                  <CyberpunkSkeleton variant="button" color="green" />
                  <CyberpunkSkeleton variant="avatar" color="cyan" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Micro-Interactions Demo */}
        <section className="glassmorphism p-8 space-y-6">
          <h2 className="text-2xl font-orbitron font-semibold text-cyberpunk-cyan">
            Micro-Interactions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Ripple Effect */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Ripple Effect</h3>
              <CyberpunkRipple color="cyan" className="glassmorphism-dark p-6 rounded-lg">
                <div className="text-center">
                  <Heart className="w-8 h-8 text-cyberpunk-cyan mx-auto mb-2" />
                  <p className="text-cyberpunk-ghost">Click me!</p>
                </div>
              </CyberpunkRipple>
            </div>

            {/* Magnetic Effect */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Magnetic</h3>
              <CyberpunkMagnetic className="glassmorphism-blue p-6 rounded-lg">
                <div className="text-center">
                  <Star className="w-8 h-8 text-cyberpunk-blue mx-auto mb-2" />
                  <p className="text-cyberpunk-ghost">Hover me!</p>
                </div>
              </CyberpunkMagnetic>
            </div>

            {/* Hover Glow */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Hover Glow</h3>
              <motion.div
                className="glassmorphism-green p-6 rounded-lg cursor-pointer"
                {...hoverProps}
              >
                <div className="text-center">
                  <Zap className="w-8 h-8 text-cyberpunk-green mx-auto mb-2" />
                  <p className="text-cyberpunk-ghost">
                    {isHovered ? 'Glowing!' : 'Hover me!'}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Transition Effects Demo */}
        <section className="glassmorphism p-8 space-y-6">
          <h2 className="text-2xl font-orbitron font-semibold text-cyberpunk-cyan">
            Transition Effects
          </h2>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <CyberpunkButton
              onClick={() => setShowTransition(!showTransition)}
              variant="secondary"
              color="magenta"
            >
              Toggle Content
            </CyberpunkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Fade */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Fade</h3>
              <CyberpunkTransition show={showTransition} variant="fade">
                <div className="glassmorphism-dark p-4 rounded-lg text-center">
                  <p className="text-cyberpunk-cyan">Fade Effect</p>
                </div>
              </CyberpunkTransition>
            </div>

            {/* Slide */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Slide</h3>
              <CyberpunkTransition show={showTransition} variant="slide" direction="up">
                <div className="glassmorphism-dark p-4 rounded-lg text-center">
                  <p className="text-cyberpunk-magenta">Slide Effect</p>
                </div>
              </CyberpunkTransition>
            </div>

            {/* Scale */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Scale</h3>
              <CyberpunkTransition show={showTransition} variant="scale">
                <div className="glassmorphism-dark p-4 rounded-lg text-center">
                  <p className="text-cyberpunk-blue">Scale Effect</p>
                </div>
              </CyberpunkTransition>
            </div>

            {/* Glitch */}
            <div className="space-y-4">
              <h3 className="text-lg font-orbitron text-cyberpunk-ghost">Glitch</h3>
              <CyberpunkTransition show={showTransition} variant="glitch">
                <div className="glassmorphism-dark p-4 rounded-lg text-center">
                  <p className="text-cyberpunk-green">Glitch Effect</p>
                </div>
              </CyberpunkTransition>
            </div>
          </div>
        </section>

        {/* Floating Action Button */}
        <CyberpunkFAB
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          color="cyan"
        >
          <RotateCcw className="w-6 h-6" />
        </CyberpunkFAB>
      </div>
    </div>
  );
};