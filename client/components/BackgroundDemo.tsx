import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CyberpunkBackgroundWrapper from './CyberpunkBackgroundWrapper';
import FloatingParticles from './FloatingParticles';
import NeonGrid from './NeonGrid';
import MatrixBackground from './MatrixBackground';

export const BackgroundDemo: React.FC = () => {
  const [currentVariant, setCurrentVariant] = useState<'particles' | 'grid' | 'matrix' | 'mixed'>('mixed');
  const [intensity, setIntensity] = useState<'low' | 'medium' | 'high'>('medium');

  return (
    <div className="min-h-screen relative">
      <CyberpunkBackgroundWrapper variant={currentVariant} intensity={intensity}>
        <div className="relative z-10 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glassmorphism p-8 max-w-2xl mx-auto mt-20"
          >
            <h1 className="text-4xl font-orbitron font-bold text-cyberpunk-cyan mb-6 text-center">
              Background Effects Demo
            </h1>
            
            <div className="space-y-6">
              <div>
                <label className="block text-cyberpunk-ghost mb-2 font-semibold">
                  Background Variant:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['particles', 'grid', 'matrix', 'mixed'] as const).map((variant) => (
                    <button
                      key={variant}
                      onClick={() => setCurrentVariant(variant)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        currentVariant === variant
                          ? 'bg-cyberpunk-cyan text-cyberpunk-dark shadow-neon-cyan'
                          : 'bg-cyberpunk-dark/50 text-cyberpunk-ghost border border-cyberpunk-cyan/30 hover:border-cyberpunk-cyan/60'
                      }`}
                    >
                      {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-cyberpunk-ghost mb-2 font-semibold">
                  Intensity:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setIntensity(level)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        intensity === level
                          ? 'bg-cyberpunk-magenta text-cyberpunk-dark shadow-neon-magenta'
                          : 'bg-cyberpunk-dark/50 text-cyberpunk-ghost border border-cyberpunk-magenta/30 hover:border-cyberpunk-magenta/60'
                      }`}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-cyberpunk-muted">
                  Current: <span className="text-cyberpunk-cyan font-semibold">{currentVariant}</span> at{' '}
                  <span className="text-cyberpunk-magenta font-semibold">{intensity}</span> intensity
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </CyberpunkBackgroundWrapper>
    </div>
  );
};

export default BackgroundDemo;