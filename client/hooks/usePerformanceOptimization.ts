import { useState, useEffect, useCallback, useRef } from 'react';
import { performanceMonitor, deviceCapabilities } from '../utils/accessibility';

interface PerformanceMetrics {
  fps: number;
  isLowEnd: boolean;
  prefersReducedMotion: boolean;
  supportsHardwareAcceleration: boolean;
  connectionSpeed: string;
  deviceMemory: number;
  cpuCores: number;
}

interface OptimizationSettings {
  enableAnimations: boolean;
  enableParticles: boolean;
  enableGlowEffects: boolean;
  enableBackgroundEffects: boolean;
  animationDuration: number;
  particleCount: number;
  glowIntensity: 'low' | 'medium' | 'high';
}

export const usePerformanceOptimization = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    isLowEnd: false,
    prefersReducedMotion: false,
    supportsHardwareAcceleration: true,
    connectionSpeed: '4g',
    deviceMemory: 4,
    cpuCores: 4
  });

  const [settings, setSettings] = useState<OptimizationSettings>({
    enableAnimations: true,
    enableParticles: true,
    enableGlowEffects: true,
    enableBackgroundEffects: true,
    animationDuration: 300,
    particleCount: 12,
    glowIntensity: 'medium'
  });

  const fpsMonitorRef = useRef<boolean>(false);
  const performanceCheckRef = useRef<boolean>(false);

  // Initialize performance metrics
  useEffect(() => {
    if (performanceCheckRef.current) return;
    performanceCheckRef.current = true;

    const initializeMetrics = () => {
      const connection = (navigator as any).connection;
      const deviceMemory = (navigator as any).deviceMemory || 4;
      const cpuCores = navigator.hardwareConcurrency || 4;

      const newMetrics: PerformanceMetrics = {
        fps: 60,
        isLowEnd: deviceCapabilities.isLowEndDevice(),
        prefersReducedMotion: deviceCapabilities.prefersReducedMotion(),
        supportsHardwareAcceleration: performanceMonitor.supportsHardwareAcceleration(),
        connectionSpeed: connection?.effectiveType || '4g',
        deviceMemory,
        cpuCores
      };

      setMetrics(newMetrics);

      // Adjust settings based on device capabilities
      const optimizedSettings: OptimizationSettings = {
        enableAnimations: !newMetrics.prefersReducedMotion,
        enableParticles: !newMetrics.isLowEnd && !newMetrics.prefersReducedMotion,
        enableGlowEffects: newMetrics.supportsHardwareAcceleration,
        enableBackgroundEffects: !newMetrics.isLowEnd,
        animationDuration: newMetrics.isLowEnd ? 150 : 300,
        particleCount: newMetrics.isLowEnd ? 4 : newMetrics.cpuCores <= 2 ? 6 : 12,
        glowIntensity: newMetrics.isLowEnd ? 'low' : newMetrics.cpuCores <= 2 ? 'medium' : 'high'
      };

      setSettings(optimizedSettings);
    };

    initializeMetrics();
  }, []);

  // Monitor FPS and adjust settings dynamically
  useEffect(() => {
    if (fpsMonitorRef.current || metrics.prefersReducedMotion) return;
    fpsMonitorRef.current = true;

    let lowFpsCount = 0;
    const fpsThreshold = 30;
    const checkInterval = 5; // Check every 5 FPS measurements

    performanceMonitor.monitorFPS((fps) => {
      setMetrics(prev => ({ ...prev, fps }));

      // Adjust settings if FPS is consistently low
      if (fps < fpsThreshold) {
        lowFpsCount++;
      } else {
        lowFpsCount = 0;
      }

      if (lowFpsCount >= checkInterval) {
        setSettings(prev => ({
          ...prev,
          enableParticles: false,
          enableBackgroundEffects: false,
          glowIntensity: 'low',
          particleCount: Math.max(2, Math.floor(prev.particleCount / 2)),
          animationDuration: Math.max(100, prev.animationDuration - 50)
        }));
        lowFpsCount = 0;
      }
    });
  }, [metrics.prefersReducedMotion]);

  // Listen for preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setMetrics(prev => ({ ...prev, prefersReducedMotion: e.matches }));
      
      if (e.matches) {
        setSettings(prev => ({
          ...prev,
          enableAnimations: false,
          enableParticles: false,
          enableGlowEffects: false,
          enableBackgroundEffects: false
        }));
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Utility functions
  const getOptimizedAnimationProps = useCallback((baseProps: any) => {
    if (!settings.enableAnimations) {
      return { ...baseProps, animate: baseProps.initial || {} };
    }

    return {
      ...baseProps,
      transition: {
        ...baseProps.transition,
        duration: settings.animationDuration / 1000
      }
    };
  }, [settings.enableAnimations, settings.animationDuration]);

  const getOptimizedParticleCount = useCallback((baseCount: number) => {
    if (!settings.enableParticles) return 0;
    return Math.min(baseCount, settings.particleCount);
  }, [settings.enableParticles, settings.particleCount]);

  const getOptimizedGlowClass = useCallback((baseClass: string) => {
    if (!settings.enableGlowEffects) return '';
    
    const intensityMap = {
      low: baseClass.replace('shadow-neon-lg', 'shadow-neon-sm').replace('shadow-neon-md', 'shadow-neon-sm'),
      medium: baseClass,
      high: baseClass.replace('shadow-neon-sm', 'shadow-neon-md').replace('shadow-neon-md', 'shadow-neon-lg')
    };

    return intensityMap[settings.glowIntensity] || baseClass;
  }, [settings.enableGlowEffects, settings.glowIntensity]);

  const shouldRenderEffect = useCallback((effectType: 'particles' | 'glow' | 'background' | 'animations') => {
    switch (effectType) {
      case 'particles':
        return settings.enableParticles;
      case 'glow':
        return settings.enableGlowEffects;
      case 'background':
        return settings.enableBackgroundEffects;
      case 'animations':
        return settings.enableAnimations;
      default:
        return true;
    }
  }, [settings]);

  // Performance testing utilities
  const runPerformanceTest = useCallback(async () => {
    const testResults = {
      paintTime: 0,
      layoutTime: 0,
      scriptTime: 0,
      renderTime: 0
    };

    // Measure paint time
    const paintStart = performance.now();
    await performanceMonitor.measurePaintTime('body');
    testResults.paintTime = performance.now() - paintStart;

    // Measure layout time
    const layoutStart = performance.now();
    document.body.offsetHeight; // Force layout
    testResults.layoutTime = performance.now() - layoutStart;

    // Measure script execution time
    const scriptStart = performance.now();
    for (let i = 0; i < 10000; i++) {
      Math.random();
    }
    testResults.scriptTime = performance.now() - scriptStart;

    // Calculate total render time
    testResults.renderTime = testResults.paintTime + testResults.layoutTime + testResults.scriptTime;

    return testResults;
  }, []);

  // Get performance recommendations
  const getPerformanceRecommendations = useCallback(() => {
    const recommendations: string[] = [];

    if (metrics.fps < 30) {
      recommendations.push('Consider reducing animation complexity due to low frame rate');
    }

    if (metrics.isLowEnd) {
      recommendations.push('Device detected as low-end, some effects have been disabled');
    }

    if (!metrics.supportsHardwareAcceleration) {
      recommendations.push('Hardware acceleration not available, glow effects may be slower');
    }

    if (metrics.connectionSpeed === 'slow-2g' || metrics.connectionSpeed === '2g') {
      recommendations.push('Slow connection detected, consider reducing asset sizes');
    }

    if (metrics.deviceMemory < 2) {
      recommendations.push('Low memory device detected, particle count has been reduced');
    }

    if (metrics.prefersReducedMotion) {
      recommendations.push('User prefers reduced motion, animations have been disabled');
    }

    return recommendations;
  }, [metrics]);

  // Manual optimization controls
  const updateSettings = useCallback((newSettings: Partial<OptimizationSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const resetToOptimal = useCallback(() => {
    const optimalSettings: OptimizationSettings = {
      enableAnimations: !metrics.prefersReducedMotion && metrics.fps >= 30,
      enableParticles: !metrics.isLowEnd && !metrics.prefersReducedMotion && metrics.fps >= 45,
      enableGlowEffects: metrics.supportsHardwareAcceleration && metrics.fps >= 30,
      enableBackgroundEffects: !metrics.isLowEnd && metrics.fps >= 30,
      animationDuration: metrics.isLowEnd ? 150 : 300,
      particleCount: metrics.isLowEnd ? 4 : metrics.cpuCores <= 2 ? 6 : 12,
      glowIntensity: metrics.isLowEnd ? 'low' : metrics.cpuCores <= 2 ? 'medium' : 'high'
    };

    setSettings(optimalSettings);
  }, [metrics]);

  return {
    metrics,
    settings,
    getOptimizedAnimationProps,
    getOptimizedParticleCount,
    getOptimizedGlowClass,
    shouldRenderEffect,
    runPerformanceTest,
    getPerformanceRecommendations,
    updateSettings,
    resetToOptimal
  };
};

// Hook for monitoring component performance
export const useComponentPerformance = (componentName: string) => {
  const renderCountRef = useRef(0);
  const lastRenderTimeRef = useRef(0);
  const [performanceData, setPerformanceData] = useState({
    renderCount: 0,
    averageRenderTime: 0,
    lastRenderTime: 0
  });

  useEffect(() => {
    const renderStart = performance.now();
    renderCountRef.current++;

    return () => {
      const renderTime = performance.now() - renderStart;
      lastRenderTimeRef.current = renderTime;

      setPerformanceData(prev => ({
        renderCount: renderCountRef.current,
        averageRenderTime: (prev.averageRenderTime * (renderCountRef.current - 1) + renderTime) / renderCountRef.current,
        lastRenderTime: renderTime
      }));

      // Log performance warnings
      if (renderTime > 16) { // More than one frame at 60fps
        console.warn(`${componentName} render took ${renderTime.toFixed(2)}ms (>16ms threshold)`);
      }
    };
  });

  const getPerformanceReport = useCallback(() => {
    return {
      componentName,
      ...performanceData,
      isPerformant: performanceData.averageRenderTime < 16,
      recommendation: performanceData.averageRenderTime > 16 
        ? 'Consider optimizing this component for better performance'
        : 'Component performance is good'
    };
  }, [componentName, performanceData]);

  return {
    performanceData,
    getPerformanceReport
  };
};