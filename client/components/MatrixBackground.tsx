import React, { useEffect, useRef, useState } from 'react';

interface MatrixBackgroundProps {
  color?: string;
  speed?: number;
  density?: number;
  className?: string;
}

export const MatrixBackground: React.FC<MatrixBackgroundProps> = ({
  color = '#00ffff',
  speed = 1,
  density = 0.02,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const dropsRef = useRef<number[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  // Matrix characters - mix of binary, katakana, and symbols
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const initializeMatrix = (canvas: HTMLCanvasElement) => {
    const fontSize = isMobile ? 14 : 12;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Initialize drops array
    dropsRef.current = Array(columns).fill(0).map(() => Math.random() * canvas.height);
  };

  const drawMatrix = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const fontSize = isMobile ? 14 : 12;
    const columns = dropsRef.current.length;

    // Create trailing effect
    ctx.fillStyle = 'rgba(10, 1, 24, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
    
    for (let i = 0; i < columns; i++) {
      // Pick random character
      const char = chars[Math.floor(Math.random() * chars.length)];
      
      // Calculate opacity based on position
      const opacity = Math.random() * 0.5 + 0.1;
      
      // Set color with opacity
      ctx.fillStyle = color.replace('#', 'rgba(') + `, ${opacity})`;
      if (color === '#00ffff') {
        ctx.fillStyle = `rgba(0, 255, 255, ${opacity})`;
      } else if (color === '#ff00ff') {
        ctx.fillStyle = `rgba(255, 0, 255, ${opacity})`;
      } else if (color === '#0080ff') {
        ctx.fillStyle = `rgba(0, 128, 255, ${opacity})`;
      } else if (color === '#00ff41') {
        ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
      }
      
      // Draw character
      ctx.fillText(char, i * fontSize, dropsRef.current[i]);
      
      // Reset drop randomly or when it reaches bottom
      if (dropsRef.current[i] > canvas.height && Math.random() > (1 - density)) {
        dropsRef.current[i] = 0;
      }
      
      // Move drop down
      dropsRef.current[i] += fontSize * speed;
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    drawMatrix(ctx, canvas);
    animationRef.current = requestAnimationFrame(animate);
  };

  const handleResize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initializeMatrix(canvas);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    handleResize();
    animationRef.current = requestAnimationFrame(animate);

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [color, speed, density, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 ${className}`}
      style={{ 
        background: 'transparent',
        mixBlendMode: 'screen',
        opacity: 0.6,
      }}
    />
  );
};

export default MatrixBackground;