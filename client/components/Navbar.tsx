import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, UserPlus } from "lucide-react";
import { ThemeSwitch } from "./ThemeSwitch";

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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            {/* Skill Development Club Logo */}
            <div className="w-10 h-10 bg-gradient-to-r from-hackathon-blue to-hackathon-purple rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">SDC</span>
            </div>
            {/* SSIT Logo */}
            <div className="w-10 h-10 bg-gradient-to-r from-hackathon-green to-hackathon-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">SSIT</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-poppins font-semibold text-lg">
                HackHertz
              </div>
              <div className="text-white/70 font-inter text-xs">
                Shree Swaminarayan Institute of Technology
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                whileHover={{ scale: 1.05 }}
                className="text-white/80 hover:text-white text-sm font-medium transition-all duration-300 hover:bg-white/10 px-3 py-2 rounded-lg"
              >
                {item.name}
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
              className="hidden sm:flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
            >
              <span>📱</span>
              <span>WhatsApp</span>
            </motion.a>

            {/* Register Button */}
            <motion.button
              onClick={onOpenRegistration}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="gradient-primary text-white px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-hackathon-blue/25 flex items-center space-x-2"
            >
              <UserPlus className="h-4 w-4" />
              <span>Register</span>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white p-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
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
        className="lg:hidden overflow-hidden bg-black/90 backdrop-blur-md border-t border-white/10"
      >
        <div className="px-4 py-6 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                scrollToSection(item.href);
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left text-white/80 hover:text-white text-base font-medium py-2 border-b border-white/10 last:border-b-0"
            >
              {item.name}
            </button>
          ))}

          <div className="pt-4 space-y-3">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full text-sm font-medium transition-all duration-300 justify-center"
            >
              <span>📱</span>
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => {
                onOpenRegistration();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gradient-primary text-white px-4 py-3 rounded-full text-sm font-medium transition-all duration-300 w-full"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              <span>Register Now</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
}