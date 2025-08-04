import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
  direction: number;
  opacity: number;
  pulsePhase: number;
}

interface CyberpunkBackgroundProps {
  variant?: 'particles' | 'grid' | 'matrix' | 'circuit';
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export const CyberpunkBackground: React.FC<CyberpunkBackgroundProps> = ({
  variant = 'particles',
  intensity = 'medium',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile devices for performance optimization
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Particle configuration based on intensity and mobile
  const getParticleConfig = () => {
    const baseConfig = {
      low: { count: isMobile ? 15 : 30, speed: 0.3 },
      medium: { count: isMobile ? 25 : 50, speed: 0.5 },
      high: { count: isMobile ? 35 : 80, speed: 0.8 },
    };
    return baseConfig[intensity];
  };

  // Initialize particles
  const initializeParticles = (canvas: HTMLCanvasElement) => {
    const config = getParticleConfig();
    const particles: Particle[] = [];
    const colors = ['#00ffff', '#ff00ff', '#0080ff', '#00ff41'];

    for (let i = 0; i < config.count; i++) {
      particles.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * config.speed + 0.1,
        direction: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.6 + 0.2,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
    
    particlesRef.current = particles;
  };

  // Draw particles
  const drawParticles = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    particlesRef.current.forEach((particle) => {
      // Update particle position
      particle.x += Math.cos(particle.direction) * particle.speed;
      particle.y += Math.sin(particle.direction) * particle.speed;
      
      // Update pulse phase for glow effect
      particle.pulsePhase += 0.02;
      const pulseIntensity = (Math.sin(particle.pulsePhase) + 1) / 2;
      
      // Wrap around screen edges
      if (particle.x < 0) particle.x = canvas.width;
      if (particle.x > canvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = canvas.height;
      if (particle.y > canvas.height) particle.y = 0;

      // Draw particle with glow effect
      const glowSize = particle.size * (1 + pulseIntensity * 0.5);
      const alpha = particle.opacity * (0.6 + pulseIntensity * 0.4);
      
      // Outer glow
      ctx.shadowColor = particle.color;
      ctx.shadowBlur = glowSize * 3;
      ctx.globalAlpha = alpha * 0.3;
      
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, glowSize, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.fill();
      
      // Inner particle
      ctx.shadowBlur = glowSize;
      ctx.globalAlpha = alpha;
      
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.fill();
      
      // Reset shadow
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    });
  };

  // Draw grid pattern
  const drawGrid = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, time: number) => {
    const gridSize = isMobile ? 40 : 30;
    const pulseIntensity = (Math.sin(time * 0.001) + 1) / 2;
    
    ctx.strokeStyle = `rgba(0, 255, 255, ${0.1 + pulseIntensity * 0.1})`;
    ctx.lineWidth = 1;
    ctx.shadowColor = '#00ffff';
    ctx.shadowBlur = 2;

    // Vertical lines
    for (let x = 0; x <= canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.shadowBlur = 0;
  };

  // Draw matrix pattern
  const drawMatrix = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, time: number) => {
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = isMobile ? 12 : 10;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    // Initialize drops
    if (drops.length === 0) {
      for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * canvas.height;
      }
    }

    ctx.fillStyle = 'rgba(10, 1, 24, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;
    
    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const alpha = Math.random() * 0.3 + 0.1;
      
      ctx.fillStyle = `rgba(0, 255, 255, ${alpha})`;
      ctx.fillText(char, i * fontSize, drops[i]);
      
      if (drops[i] > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += fontSize;
    }
  };

  // Draw circuit pattern
  const drawCircuit = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, time: number) => {
    const pulseIntensity = (Math.sin(time * 0.002) + 1) / 2;
    const nodeSize = 3;
    const spacing = isMobile ? 80 : 60;
    
    ctx.strokeStyle = `rgba(0, 255, 255, ${0.2 + pulseIntensity * 0.2})`;
    ctx.fillStyle = `rgba(255, 0, 255, ${0.3 + pulseIntensity * 0.3})`;
    ctx.lineWidth = 1;
    ctx.shadowColor = '#00ffff';
    ctx.shadowBlur = 3;

    // Draw circuit nodes and connections
    for (let x = spacing; x < canvas.width; x += spacing) {
      for (let y = spacing; y < canvas.height; y += spacing) {
        // Draw node
        ctx.beginPath();
        ctx.arc(x, y, nodeSize, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw connections (randomly)
        if (Math.random() > 0.7) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          if (x + spacing < canvas.width) {
            ctx.lineTo(x + spacing, y);
          }
          ctx.stroke();
        }
        
        if (Math.random() > 0.7) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          if (y + spacing < canvas.height) {
            ctx.lineTo(x, y + spacing);
          }
          ctx.stroke();
        }
      }
    }

    ctx.shadowBlur = 0;
  };

  // Animation loop
  const animate = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw based on variant
    switch (variant) {
      case 'particles':
        drawParticles(ctx, canvas);
        break;
      case 'grid':
        drawGrid(ctx, canvas, time);
        break;
      case 'matrix':
        drawMatrix(ctx, canvas, time);
        break;
      case 'circuit':
        drawCircuit(ctx, canvas, time);
        break;
    }

    animationRef.current = requestAnimationFrame(animate);
  };

  // Handle canvas resize
  const handleResize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    if (variant === 'particles') {
      initializeParticles(canvas);
    }
  };

  // Initialize canvas and animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    handleResize();
    
    if (variant === 'particles') {
      initializeParticles(canvas);
    }

    animationRef.current = requestAnimationFrame(animate);

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [variant, intensity, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 ${className}`}
      style={{ 
        background: 'transparent',
        mixBlendMode: variant === 'matrix' ? 'screen' : 'normal'
      }}
    />
  );
};

export default CyberpunkBackground;