import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, UserPlus } from "lucide-react";
import { useDeviceCapabilities } from "./ResponsiveCyberpunkWrapper";

interface NavbarProps {
  onOpenRegistration: () => void;
}

const navItems = [
  { name: "About", href: "#about" },
  { name: "Timeline", href: "#timeline" },
  { name: "Prizes", href: "#prizes" },
  { name: "FAQ", href: "#faq" },
];

const scrollToSection = (href: string) => {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export function Navbar({ onOpenRegistration }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const deviceCapabilities = useDeviceCapabilities();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={deviceCapabilities.prefersReducedMotion ? {} : { y: -100 }}
      animate={deviceCapabilities.prefersReducedMotion ? {} : { y: 0 }}
      transition={deviceCapabilities.prefersReducedMotion ? {} : { duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? `glassmorphism border-b border-cyberpunk-cyan/20 ${deviceCapabilities.isMobile ? 'cyberpunk-responsive' : ''}`
          : `bg-cyberpunk-space/30 ${deviceCapabilities.supportsBackdropFilter ? 'backdrop-blur-sm' : 'bg-cyberpunk-space/80'}`
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={deviceCapabilities.prefersReducedMotion ? {} : { scale: 1.05 }}
            className={`flex items-center space-x-3 group ${deviceCapabilities.isMobile ? 'touch-friendly' : ''}`}
          >
            {/* Skill Development Club Logo */}
            <div className={`w-10 h-10 bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta rounded-lg flex items-center justify-center transition-all duration-300 ${
              deviceCapabilities.prefersReducedMotion ? '' : 'shadow-neon-cyan group-hover:shadow-neon-lg'
            } ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}`}>
              <span className="text-cyberpunk-dark font-orbitron font-bold text-xs">SDC</span>
            </div>
            {/* SSIT Logo */}
            <div className={`w-10 h-10 bg-gradient-to-r from-cyberpunk-green to-cyberpunk-blue rounded-lg flex items-center justify-center transition-all duration-300 ${
              deviceCapabilities.prefersReducedMotion ? '' : 'shadow-neon-green group-hover:shadow-neon-lg'
            } ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}`}>
              <span className="text-cyberpunk-dark font-orbitron font-bold text-xs">SSIT</span>
            </div>
            <div className="hidden sm:block">
              <div className={`text-cyberpunk-ghost font-orbitron font-semibold transition-all duration-300 ${
                deviceCapabilities.isMobile ? 'text-base' : 'text-lg'
              } ${
                deviceCapabilities.prefersReducedMotion ? '' : 'text-shadow-neon-cyan group-hover:text-shadow-neon-lg'
              } ${deviceCapabilities.isMobile ? 'neon-responsive' : ''}`}>
                HackHertz
              </div>
              <div className="text-cyberpunk-muted font-inter text-xs">
                Shree Swaminarayan Institute of Technology
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item, index) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative text-cyberpunk-ghost/80 hover:text-cyberpunk-cyan text-sm font-orbitron font-medium transition-all duration-300 px-4 py-2 rounded-lg border border-transparent hover:border-cyberpunk-cyan/30 hover:shadow-neon-sm hover:bg-cyberpunk-dark/20 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyberpunk-cyan/10 to-cyberpunk-magenta/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* WhatsApp Button */}
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex items-center space-x-2 bg-cyberpunk-green/20 border border-cyberpunk-green/40 hover:bg-cyberpunk-green/30 hover:border-cyberpunk-green/60 text-cyberpunk-green px-4 py-2 rounded-full text-sm font-orbitron font-medium transition-all duration-300 hover:shadow-neon-green"
            >
              <span>📱</span>
              <span>WhatsApp</span>
            </motion.a>

            {/* Register Button */}
            <motion.button
              onClick={onOpenRegistration}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative gradient-primary text-cyberpunk-dark px-6 py-2 rounded-full font-orbitron font-semibold text-sm transition-all duration-300 hover:shadow-neon-cyan flex items-center space-x-2 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              <UserPlus className="h-4 w-4 relative z-10" />
              <span className="relative z-10">Register</span>
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="lg:hidden text-cyberpunk-cyan p-2 border border-cyberpunk-cyan/30 rounded-lg hover:border-cyberpunk-cyan/60 hover:shadow-neon-sm transition-all duration-300 hover:bg-cyberpunk-dark/20"
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          height: isMobileMenuOpen ? "auto" : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="lg:hidden overflow-hidden glassmorphism-dark border-t border-cyberpunk-magenta/20"
      >
        <div className="px-4 py-6 space-y-4">
          {navItems.map((item, index) => (
            <motion.button
              key={item.name}
              onClick={() => {
                scrollToSection(item.href);
                setIsMobileMenuOpen(false);
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: isMobileMenuOpen ? 1 : 0, 
                x: isMobileMenuOpen ? 0 : -20 
              }}
              transition={{ 
                duration: 0.3, 
                delay: isMobileMenuOpen ? index * 0.1 : 0 
              }}
              className="block w-full text-left text-cyberpunk-ghost/80 hover:text-cyberpunk-magenta text-base font-orbitron font-medium py-3 px-4 border-b border-cyberpunk-magenta/20 last:border-b-0 hover:bg-cyberpunk-dark/30 hover:shadow-neon-sm rounded-lg transition-all duration-300"
            >
              {item.name}
            </motion.button>
          ))}

          <div className="pt-4 space-y-3">
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isMobileMenuOpen ? 1 : 0, 
                y: isMobileMenuOpen ? 0 : 20 
              }}
              transition={{ 
                duration: 0.3, 
                delay: isMobileMenuOpen ? navItems.length * 0.1 : 0 
              }}
              className="flex items-center space-x-2 bg-cyberpunk-green/20 border border-cyberpunk-green/40 hover:bg-cyberpunk-green/30 hover:border-cyberpunk-green/60 text-cyberpunk-green px-4 py-3 rounded-full text-sm font-orbitron font-medium transition-all duration-300 justify-center hover:shadow-neon-green"
            >
              <span>📱</span>
              <span>WhatsApp</span>
            </motion.a>
            <motion.button
              onClick={() => {
                onOpenRegistration();
                setIsMobileMenuOpen(false);
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isMobileMenuOpen ? 1 : 0, 
                y: isMobileMenuOpen ? 0 : 20 
              }}
              transition={{ 
                duration: 0.3, 
                delay: isMobileMenuOpen ? (navItems.length + 1) * 0.1 : 0 
              }}
              className="flex items-center justify-center gradient-primary text-cyberpunk-dark px-4 py-3 rounded-full text-sm font-orbitron font-medium transition-all duration-300 w-full hover:shadow-neon-cyan"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              <span>Register Now</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
}