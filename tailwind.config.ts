import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          light: "#3B82F6",
          dark: "#5F259F",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          light: "#22C55E",
          dark: "#16A34A",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Cyberpunk Color System
        cyberpunk: {
          // Primary Dark Colors
          "space": "#0a0118",
          "dark": "#1a0b2e", 
          "medium": "#2d1b69",
          "royal": "#4c1d95",
          // Neon Accent Colors
          "cyan": "#00ffff",
          "magenta": "#ff00ff", 
          "blue": "#0080ff",
          "green": "#00ff41",
          // Supporting Colors
          "soft": "#c026d3",
          "deep": "#a21caf",
          "ghost": "#f8fafc",
          "muted": "#94a3b8",
        },
        // Neon glow variants for different intensities
        neon: {
          cyan: {
            50: "#e6ffff",
            100: "#ccffff", 
            200: "#99ffff",
            300: "#66ffff",
            400: "#33ffff",
            500: "#00ffff",
            600: "#00cccc",
            700: "#009999",
            800: "#006666",
            900: "#003333",
          },
          magenta: {
            50: "#ffe6ff",
            100: "#ffccff",
            200: "#ff99ff", 
            300: "#ff66ff",
            400: "#ff33ff",
            500: "#ff00ff",
            600: "#cc00cc",
            700: "#990099",
            800: "#660066",
            900: "#330033",
          },
          blue: {
            50: "#e6f3ff",
            100: "#cce6ff",
            200: "#99ccff",
            300: "#66b3ff",
            400: "#3399ff",
            500: "#0080ff",
            600: "#0066cc",
            700: "#004d99",
            800: "#003366",
            900: "#001a33",
          },
          green: {
            50: "#e6ffe9",
            100: "#ccffd2",
            200: "#99ffa6",
            300: "#66ff79",
            400: "#33ff5d",
            500: "#00ff41",
            600: "#00cc34",
            700: "#009927",
            800: "#00661a",
            900: "#00330d",
          },
        },
        // Legacy colors for backward compatibility
        bg: {
          light: "#F3F4F6",
          dark: "#0F0E17",
        },
        text: {
          light: "#1F2937",
          dark: "#E5E7EB",
        },
        hackhertz: {
          blue: "#3B82F6",
          purple: "#5F259F",
          green: "#22C55E",
          darkgreen: "#16A34A",
          dark: "#0F0E17",
          gray: "#6B7280",
        },
      },
      spacing: {
        18: "4.5rem",
        72: "18rem",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "1.5rem",
        "2xl": "2rem",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulse3d: {
          "0%, 100%": { transform: "scale3d(1, 1, 1)" },
          "50%": { transform: "scale3d(1.05, 1.05, 1.05)" },
        },
        // Cyberpunk animations
        "neon-pulse": {
          "0%, 100%": { 
            boxShadow: "0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor",
            opacity: "1"
          },
          "50%": { 
            boxShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor",
            opacity: "0.8"
          },
        },
        "text-glow": {
          "0%, 100%": { 
            textShadow: "0 0 5px currentColor, 0 0 10px currentColor",
          },
          "50%": { 
            textShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor",
          },
        },
        "border-glow": {
          "0%, 100%": { 
            borderColor: "currentColor",
            boxShadow: "0 0 5px currentColor"
          },
          "50%": { 
            borderColor: "currentColor",
            boxShadow: "0 0 15px currentColor, 0 0 25px currentColor"
          },
        },
        "flicker": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
          "75%": { opacity: "0.9" },
        },
        // Enhanced Cyberpunk Animations
        "pulse-glow": {
          "0%, 100%": { 
            boxShadow: "0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor",
            opacity: "1"
          },
          "50%": { 
            boxShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor",
            opacity: "0.8"
          },
        },
        "glitch": {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        "glitch-1": {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-1px, 1px)" },
          "40%": { transform: "translate(-1px, -1px)" },
          "60%": { transform: "translate(1px, 1px)" },
          "80%": { transform: "translate(1px, -1px)" },
          "100%": { transform: "translate(0)" },
        },
        "glitch-2": {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(1px, -1px)" },
          "40%": { transform: "translate(1px, 1px)" },
          "60%": { transform: "translate(-1px, -1px)" },
          "80%": { transform: "translate(-1px, 1px)" },
          "100%": { transform: "translate(0)" },
        },
        "particle-float": {
          "0%, 100%": { 
            transform: "translateY(0px) translateX(0px)",
            opacity: "0.7"
          },
          "25%": { 
            transform: "translateY(-10px) translateX(5px)",
            opacity: "1"
          },
          "50%": { 
            transform: "translateY(-20px) translateX(-5px)",
            opacity: "0.8"
          },
          "75%": { 
            transform: "translateY(-10px) translateX(3px)",
            opacity: "0.9"
          },
        },
        "particle-drift": {
          "0%": { 
            transform: "translateX(-100px) translateY(0px)",
            opacity: "0"
          },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { 
            transform: "translateX(100vw) translateY(-50px)",
            opacity: "0"
          },
        },
        "particle-pulse": {
          "0%, 100%": { 
            transform: "scale(1)",
            opacity: "0.6"
          },
          "50%": { 
            transform: "scale(1.2)",
            opacity: "1"
          },
        },
        "text-pulse": {
          "0%, 100%": { 
            textShadow: "0 0 5px currentColor, 0 0 10px currentColor"
          },
          "50%": { 
            textShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor"
          },
        },
        "loading-dots": {
          "0%, 20%": { opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "loading-pulse": {
          "0%, 100%": { 
            transform: "scale(1)",
            opacity: "0.7"
          },
          "50%": { 
            transform: "scale(1.1)",
            opacity: "1"
          },
        },
        "matrix-scroll": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "20px 20px" },
        },
        "circuit-pulse": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.7" },
        },
        "blink": {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        "neon-grid-pulse": {
          "0%, 100%": { opacity: "0.1" },
          "50%": { opacity: "0.3" },
        },
        "particle-glow": {
          "0%, 100%": { 
            boxShadow: "0 0 5px currentColor, 0 0 10px currentColor",
            transform: "scale(1)"
          },
          "50%": { 
            boxShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor",
            transform: "scale(1.1)"
          },
        },
        "matrix-rain": {
          "0%": { 
            transform: "translateY(-100vh)",
            opacity: "0"
          },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { 
            transform: "translateY(100vh)",
            opacity: "0"
          },
        },
        "loading-spinner": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "loading-wave": {
          "0%, 40%, 100%": { transform: "scaleY(0.4)" },
          "20%": { transform: "scaleY(1)" },
        },
        "skeleton-shimmer": {
          "0%": { backgroundPosition: "-200px 0" },
          "100%": { backgroundPosition: "calc(200px + 100%) 0" },
        },
        "ripple-effect": {
          "0%": { transform: "scale(0)", opacity: "1" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
        "button-press": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.95)" },
          "100%": { transform: "scale(1)" },
        },
        "neon-flicker": {
          "0%, 100%": { 
            opacity: "1",
            textShadow: "0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor"
          },
          "50%": { 
            opacity: "0.8",
            textShadow: "0 0 2px currentColor, 0 0 5px currentColor, 0 0 8px currentColor"
          },
        },
        "data-stream": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        pulse3d: "pulse3d 2s ease-in-out infinite",
        // Cyberpunk animations
        "neon-pulse": "neon-pulse 2s ease-in-out infinite",
        "text-glow": "text-glow 2s ease-in-out infinite",
        "border-glow": "border-glow 2s ease-in-out infinite",
        "flicker": "flicker 0.15s ease-in-out infinite alternate",
        // Enhanced Cyberpunk Animations
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "pulse-glow-fast": "pulse-glow 1s ease-in-out infinite",
        "pulse-glow-slow": "pulse-glow 3s ease-in-out infinite",
        "glitch": "glitch 0.3s ease-in-out infinite alternate",
        "glitch-1": "glitch-1 0.3s ease-in-out infinite alternate",
        "glitch-2": "glitch-2 0.3s ease-in-out infinite alternate",
        "particle-float": "particle-float 6s ease-in-out infinite",
        "particle-float-delayed": "particle-float 6s ease-in-out infinite 2s",
        "particle-drift": "particle-drift 8s linear infinite",
        "particle-pulse": "particle-pulse 3s ease-in-out infinite",
        "text-pulse": "text-pulse 2s ease-in-out infinite",
        "loading-dots": "loading-dots 1.5s ease-in-out infinite",
        "loading-pulse": "loading-pulse 2s ease-in-out infinite",
        "matrix-scroll": "matrix-scroll 20s linear infinite",
        "circuit-pulse": "circuit-pulse 4s ease-in-out infinite",
        "blink": "blink 1s step-end infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        "neon-grid-pulse": "neon-grid-pulse 3s ease-in-out infinite",
        "particle-glow": "particle-glow 2s ease-in-out infinite",
        "matrix-rain": "matrix-rain 8s linear infinite",
        "loading-spinner": "loading-spinner 1s linear infinite",
        "loading-wave": "loading-wave 1.2s ease-in-out infinite",
        "skeleton-shimmer": "skeleton-shimmer 2s ease-in-out infinite",
        "ripple-effect": "ripple-effect 0.6s ease-out",
        "button-press": "button-press 0.2s ease-in-out",
        "neon-flicker": "neon-flicker 0.15s ease-in-out infinite alternate",
        "data-stream": "data-stream 2s ease-in-out infinite",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        orbitron: ["Orbitron", "monospace"],
        mono: ["JetBrains Mono", "monospace"],
      },
      // Cyberpunk-specific utilities
      boxShadow: {
        'neon-sm': '0 0 3px currentColor, 0 0 6px currentColor',
        'neon-md': '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
        'neon-lg': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
        'neon-xl': '0 0 15px currentColor, 0 0 30px currentColor, 0 0 45px currentColor',
        'neon-cyan': '0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff',
        'neon-magenta': '0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 15px #ff00ff',
        'neon-blue': '0 0 5px #0080ff, 0 0 10px #0080ff, 0 0 15px #0080ff',
        'neon-green': '0 0 5px #00ff41, 0 0 10px #00ff41, 0 0 15px #00ff41',
        // Enhanced glassmorphism shadows
        'glass-cyan': '0 0 5px rgba(0, 255, 255, 0.2), 0 0 10px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05)',
        'glass-cyan-hover': '0 0 15px rgba(0, 255, 255, 0.4), 0 0 25px rgba(0, 255, 255, 0.2), 0 0 35px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.1)',
        'glass-magenta': '0 0 5px rgba(255, 0, 255, 0.2), 0 0 10px rgba(255, 0, 255, 0.1), inset 0 0 20px rgba(255, 0, 255, 0.05)',
        'glass-magenta-hover': '0 0 15px rgba(255, 0, 255, 0.4), 0 0 25px rgba(255, 0, 255, 0.2), 0 0 35px rgba(255, 0, 255, 0.1), inset 0 0 20px rgba(255, 0, 255, 0.1)',
        'glass-blue': '0 0 5px rgba(0, 128, 255, 0.2), 0 0 10px rgba(0, 128, 255, 0.1), inset 0 0 20px rgba(0, 128, 255, 0.05)',
        'glass-blue-hover': '0 0 15px rgba(0, 128, 255, 0.4), 0 0 25px rgba(0, 128, 255, 0.2), 0 0 35px rgba(0, 128, 255, 0.1), inset 0 0 20px rgba(0, 128, 255, 0.1)',
        'glass-green': '0 0 5px rgba(0, 255, 65, 0.2), 0 0 10px rgba(0, 255, 65, 0.1), inset 0 0 20px rgba(0, 255, 65, 0.05)',
        'glass-green-hover': '0 0 15px rgba(0, 255, 65, 0.4), 0 0 25px rgba(0, 255, 65, 0.2), 0 0 35px rgba(0, 255, 65, 0.1), inset 0 0 20px rgba(0, 255, 65, 0.1)',
      },
      textShadow: {
        'neon-sm': '0 0 3px currentColor, 0 0 6px currentColor',
        'neon-md': '0 0 5px currentColor, 0 0 10px currentColor',
        'neon-lg': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
        'neon-cyan': '0 0 5px #00ffff, 0 0 10px #00ffff',
        'neon-magenta': '0 0 5px #ff00ff, 0 0 10px #ff00ff',
        'neon-blue': '0 0 5px #0080ff, 0 0 10px #0080ff',
        'neon-green': '0 0 5px #00ff41, 0 0 10px #00ff41',
      },
      backdropBlur: {
        'cyberpunk': '16px',
      },
      backgroundImage: {
        'matrix': 'linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px)',
        'circuit': 'radial-gradient(circle at 25% 25%, rgba(0, 255, 255, 0.1) 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(255, 0, 255, 0.1) 2px, transparent 2px)',
        'cyberpunk-gradient': 'linear-gradient(135deg, #0a0118 0%, #1a0b2e 50%, #2d1b69 100%)',
        'neon-gradient': 'linear-gradient(135deg, #00ffff 0%, #ff00ff 100%)',
        'neon-gradient-alt': 'linear-gradient(135deg, #0080ff 0%, #00ff41 100%)',
        'cyberpunk-grid': 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
        'cyberpunk-grid-mobile': 'linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)',
        'cyberpunk-dots': 'radial-gradient(circle at 1px 1px, rgba(255, 0, 255, 0.1) 1px, transparent 0)',
        'cyberpunk-circuit': 'radial-gradient(circle at 25% 25%, rgba(0, 255, 255, 0.08) 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(255, 0, 255, 0.08) 2px, transparent 2px)',
        // Responsive background variants
        'cyberpunk-grid-sm': 'linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)',
        'cyberpunk-dots-sm': 'radial-gradient(circle at 1px 1px, rgba(255, 0, 255, 0.05) 1px, transparent 0)',
        'cyberpunk-circuit-sm': 'radial-gradient(circle at 25% 25%, rgba(0, 255, 255, 0.04) 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(255, 0, 255, 0.04) 2px, transparent 2px)',
      },
      backgroundSize: {
        'matrix': '20px 20px',
        'circuit': '40px 40px',
        'cyberpunk-grid': '30px 30px',
        'cyberpunk-grid-mobile': '40px 40px',
        'cyberpunk-grid-sm': '50px 50px',
        'cyberpunk-dots': '20px 20px',
        'cyberpunk-dots-sm': '30px 30px',
        'cyberpunk-circuit': '40px 40px',
        'cyberpunk-circuit-sm': '60px 60px',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    // Custom plugin for text-shadow and glassmorphism utilities
    function({ addUtilities }: { addUtilities: any }) {
      const textShadowUtilities = {
        '.text-shadow-neon-sm': {
          textShadow: '0 0 3px currentColor, 0 0 6px currentColor',
        },
        '.text-shadow-neon-md': {
          textShadow: '0 0 5px currentColor, 0 0 10px currentColor',
        },
        '.text-shadow-neon-lg': {
          textShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
        },
        '.text-shadow-neon-cyan': {
          textShadow: '0 0 5px #00ffff, 0 0 10px #00ffff',
        },
        '.text-shadow-neon-magenta': {
          textShadow: '0 0 5px #ff00ff, 0 0 10px #ff00ff',
        },
        '.text-shadow-neon-blue': {
          textShadow: '0 0 5px #0080ff, 0 0 10px #0080ff',
        },
        '.text-shadow-neon-green': {
          textShadow: '0 0 5px #00ff41, 0 0 10px #00ff41',
        },
      };

      const glassmorphismUtilities = {
        // Enhanced Glass Card Base
        '.glass-card': {
          background: 'rgba(26, 11, 46, 0.35)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 255, 255, 0.3)',
          borderRadius: '16px',
          boxShadow: '0 0 5px rgba(0, 255, 255, 0.2), 0 0 10px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05), 0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
        },
        '.glass-card::before': {
          content: '""',
          position: 'absolute',
          top: '0',
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.1), transparent)',
          transition: 'left 0.6s ease',
          zIndex: '0',
        },
        '.glass-card > *': {
          position: 'relative',
          zIndex: '1',
        },
        '.glass-card:hover': {
          borderColor: 'rgba(0, 255, 255, 0.6)',
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.4), 0 0 25px rgba(0, 255, 255, 0.2), 0 0 35px rgba(0, 255, 255, 0.1), inset 0 0 25px rgba(0, 255, 255, 0.1), 0 12px 40px rgba(0, 0, 0, 0.4)',
          transform: 'translateY(-3px) scale(1.02)',
        },
        '.glass-card:hover::before': {
          left: '100%',
        },
        '.glass-card:focus-within': {
          borderColor: 'rgba(0, 255, 255, 0.8)',
          boxShadow: '0 0 20px rgba(0, 255, 255, 0.5), 0 0 30px rgba(0, 255, 255, 0.3), 0 0 40px rgba(0, 255, 255, 0.1), inset 0 0 25px rgba(0, 255, 255, 0.15), 0 0 0 3px rgba(0, 255, 255, 0.2)',
          outline: 'none',
        },
        '.glass-card:active': {
          transform: 'translateY(-1px) scale(1.01)',
          transition: 'all 0.1s ease',
        },

        // Glass Card Magenta Variant
        '.glass-card-magenta': {
          background: 'rgba(26, 11, 46, 0.35)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 0, 255, 0.3)',
          borderRadius: '16px',
          boxShadow: '0 0 5px rgba(255, 0, 255, 0.2), 0 0 10px rgba(255, 0, 255, 0.1), inset 0 0 20px rgba(255, 0, 255, 0.05), 0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
        },
        '.glass-card-magenta::before': {
          content: '""',
          position: 'absolute',
          top: '0',
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 0, 255, 0.1), transparent)',
          transition: 'left 0.6s ease',
          zIndex: '0',
        },
        '.glass-card-magenta > *': {
          position: 'relative',
          zIndex: '1',
        },
        '.glass-card-magenta:hover': {
          borderColor: 'rgba(255, 0, 255, 0.6)',
          boxShadow: '0 0 15px rgba(255, 0, 255, 0.4), 0 0 25px rgba(255, 0, 255, 0.2), 0 0 35px rgba(255, 0, 255, 0.1), inset 0 0 25px rgba(255, 0, 255, 0.1), 0 12px 40px rgba(0, 0, 0, 0.4)',
          transform: 'translateY(-3px) scale(1.02)',
        },
        '.glass-card-magenta:hover::before': {
          left: '100%',
        },
        '.glass-card-magenta:focus-within': {
          borderColor: 'rgba(255, 0, 255, 0.8)',
          boxShadow: '0 0 20px rgba(255, 0, 255, 0.5), 0 0 30px rgba(255, 0, 255, 0.3), 0 0 40px rgba(255, 0, 255, 0.1), inset 0 0 25px rgba(255, 0, 255, 0.15), 0 0 0 3px rgba(255, 0, 255, 0.2)',
          outline: 'none',
        },

        // Glass Card Blue Variant
        '.glass-card-blue': {
          background: 'rgba(26, 11, 46, 0.35)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 128, 255, 0.3)',
          borderRadius: '16px',
          boxShadow: '0 0 5px rgba(0, 128, 255, 0.2), 0 0 10px rgba(0, 128, 255, 0.1), inset 0 0 20px rgba(0, 128, 255, 0.05), 0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
        },
        '.glass-card-blue::before': {
          content: '""',
          position: 'absolute',
          top: '0',
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(0, 128, 255, 0.1), transparent)',
          transition: 'left 0.6s ease',
          zIndex: '0',
        },
        '.glass-card-blue > *': {
          position: 'relative',
          zIndex: '1',
        },
        '.glass-card-blue:hover': {
          borderColor: 'rgba(0, 128, 255, 0.6)',
          boxShadow: '0 0 15px rgba(0, 128, 255, 0.4), 0 0 25px rgba(0, 128, 255, 0.2), 0 0 35px rgba(0, 128, 255, 0.1), inset 0 0 25px rgba(0, 128, 255, 0.1), 0 12px 40px rgba(0, 0, 0, 0.4)',
          transform: 'translateY(-3px) scale(1.02)',
        },
        '.glass-card-blue:hover::before': {
          left: '100%',
        },
        '.glass-card-blue:focus-within': {
          borderColor: 'rgba(0, 128, 255, 0.8)',
          boxShadow: '0 0 20px rgba(0, 128, 255, 0.5), 0 0 30px rgba(0, 128, 255, 0.3), 0 0 40px rgba(0, 128, 255, 0.1), inset 0 0 25px rgba(0, 128, 255, 0.15), 0 0 0 3px rgba(0, 128, 255, 0.2)',
          outline: 'none',
        },

        // Glass Card Green Variant
        '.glass-card-green': {
          background: 'rgba(26, 11, 46, 0.35)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 255, 65, 0.3)',
          borderRadius: '16px',
          boxShadow: '0 0 5px rgba(0, 255, 65, 0.2), 0 0 10px rgba(0, 255, 65, 0.1), inset 0 0 20px rgba(0, 255, 65, 0.05), 0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
        },
        '.glass-card-green::before': {
          content: '""',
          position: 'absolute',
          top: '0',
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(0, 255, 65, 0.1), transparent)',
          transition: 'left 0.6s ease',
          zIndex: '0',
        },
        '.glass-card-green > *': {
          position: 'relative',
          zIndex: '1',
        },
        '.glass-card-green:hover': {
          borderColor: 'rgba(0, 255, 65, 0.6)',
          boxShadow: '0 0 15px rgba(0, 255, 65, 0.4), 0 0 25px rgba(0, 255, 65, 0.2), 0 0 35px rgba(0, 255, 65, 0.1), inset 0 0 25px rgba(0, 255, 65, 0.1), 0 12px 40px rgba(0, 0, 0, 0.4)',
          transform: 'translateY(-3px) scale(1.02)',
        },
        '.glass-card-green:hover::before': {
          left: '100%',
        },
        '.glass-card-green:focus-within': {
          borderColor: 'rgba(0, 255, 65, 0.8)',
          boxShadow: '0 0 20px rgba(0, 255, 65, 0.5), 0 0 30px rgba(0, 255, 65, 0.3), 0 0 40px rgba(0, 255, 65, 0.1), inset 0 0 25px rgba(0, 255, 65, 0.15), 0 0 0 3px rgba(0, 255, 65, 0.2)',
          outline: 'none',
        },

        // Interactive Glass Card
        '.glass-card-interactive': {
          background: 'rgba(26, 11, 46, 0.3)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 255, 255, 0.2)',
          borderRadius: '16px',
          boxShadow: '0 0 5px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.03), 0 8px 32px rgba(0, 0, 0, 0.2)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden',
        },
        '.glass-card-interactive::before': {
          content: '""',
          position: 'absolute',
          top: '0',
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.08), transparent)',
          transition: 'left 0.6s ease',
          zIndex: '0',
        },
        '.glass-card-interactive > *': {
          position: 'relative',
          zIndex: '1',
        },
        '.glass-card-interactive:hover': {
          borderColor: 'rgba(0, 255, 255, 0.5)',
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.3), 0 0 25px rgba(0, 255, 255, 0.15), inset 0 0 25px rgba(0, 255, 255, 0.08), 0 12px 40px rgba(0, 0, 0, 0.3)',
          transform: 'translateY(-4px) scale(1.03)',
        },
        '.glass-card-interactive:hover::before': {
          left: '100%',
        },
        '.glass-card-interactive:focus': {
          borderColor: 'rgba(0, 255, 255, 0.7)',
          boxShadow: '0 0 18px rgba(0, 255, 255, 0.4), 0 0 28px rgba(0, 255, 255, 0.2), inset 0 0 25px rgba(0, 255, 255, 0.1), 0 0 0 3px rgba(0, 255, 255, 0.2)',
          outline: 'none',
        },
        '.glass-card-interactive:active': {
          transform: 'translateY(-2px) scale(1.02)',
          boxShadow: '0 0 12px rgba(0, 255, 255, 0.4), 0 0 20px rgba(0, 255, 255, 0.2), inset 0 0 20px rgba(0, 255, 255, 0.1), 0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.1s ease',
        },

        // Enhanced Glassmorphism Variants for better accessibility
        '.glass-card-accessible': {
          background: 'rgba(26, 11, 46, 0.4)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '2px solid rgba(0, 255, 255, 0.3)',
          borderRadius: '16px',
          boxShadow: '0 0 5px rgba(0, 255, 255, 0.2), 0 0 10px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05), 0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
        },
        '.glass-card-accessible:focus-visible': {
          borderColor: 'rgba(0, 255, 255, 0.9)',
          boxShadow: '0 0 25px rgba(0, 255, 255, 0.6), 0 0 35px rgba(0, 255, 255, 0.4), 0 0 45px rgba(0, 255, 255, 0.2), inset 0 0 25px rgba(0, 255, 255, 0.15), 0 0 0 4px rgba(0, 255, 255, 0.3)',
          outline: 'none',
          transform: 'translateY(-2px) scale(1.01)',
        },

        // Responsive cyberpunk utilities
        '.cyberpunk-responsive': {
          '@media (max-width: 768px)': {
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            boxShadow: '0 0 3px currentColor, 0 0 6px currentColor',
          },
          '@media (max-width: 480px)': {
            backdropFilter: 'blur(5px)',
            WebkitBackdropFilter: 'blur(5px)',
            boxShadow: '0 0 2px currentColor',
          },
        },

        '.neon-responsive': {
          '@media (max-width: 768px)': {
            boxShadow: '0 0 3px currentColor, 0 0 6px currentColor',
            textShadow: '0 0 3px currentColor, 0 0 6px currentColor',
          },
          '@media (max-width: 480px)': {
            boxShadow: '0 0 2px currentColor',
            textShadow: '0 0 2px currentColor',
          },
        },

        '.touch-friendly': {
          minHeight: '44px',
          minWidth: '44px',
          '@media (hover: none) and (pointer: coarse)': {
            transform: 'none',
          },
        },

        '.reduced-motion-safe': {
          '@media (prefers-reduced-motion: reduce)': {
            animation: 'none !important',
            transition: 'none !important',
            transform: 'none !important',
            boxShadow: 'none !important',
            textShadow: 'none !important',
          },
        },
      };

      addUtilities({ ...textShadowUtilities, ...glassmorphismUtilities });
    },
  ],
} satisfies Config;
