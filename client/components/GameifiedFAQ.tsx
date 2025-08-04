import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, UserPlus, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQItem[];
  onOpenRegistration?: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ faqs, onOpenRegistration }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleFAQClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div 
                className="cyberpunk-card cursor-pointer relative group"
                onClick={() => handleFAQClick(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                tabIndex={0}
                role="button"
                aria-expanded={isOpen}
                aria-label={`FAQ: ${faq.question}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFAQClick(index);
                  }
                }}
              >
                {/* Question icon with glow */}
                <div className="absolute -left-2 top-6 w-8 h-8 bg-cyberpunk-dark rounded-full flex items-center justify-center border border-cyberpunk-cyan/30 group-hover:border-cyberpunk-cyan/60 transition-colors">
                  <HelpCircle className="h-4 w-4 text-cyberpunk-cyan group-hover:text-cyberpunk-cyan group-hover:drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]" />
                </div>

                <div className="flex items-center justify-between pl-8">
                  <h3 className="text-lg font-semibold text-cyberpunk-ghost pr-4 text-glow-cyan group-hover:text-glow-cyan">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ 
                      rotate: isOpen ? 180 : 0,
                      color: isOpen ? "var(--cyberpunk-cyan)" : "var(--cyberpunk-muted)"
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="h-5 w-5 drop-shadow-[0_0_3px_rgba(0,255,255,0.3)]" />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: 'auto', 
                        opacity: 1,
                        transition: {
                          height: { duration: 0.4, ease: "easeInOut" },
                          opacity: { duration: 0.3, delay: 0.1 }
                        }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: {
                          height: { duration: 0.3, ease: "easeInOut" },
                          opacity: { duration: 0.2 }
                        }
                      }}
                      className="overflow-hidden"
                    >
                      <motion.div 
                        className="pt-4 mt-4 border-t border-cyberpunk-cyan/20 pl-8"
                        initial={{ y: -10 }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {/* Neon accent line */}
                        <div className="w-12 h-0.5 bg-gradient-to-r from-cyberpunk-cyan to-cyberpunk-magenta mb-3 rounded-full opacity-60" />
                        <p className="text-cyberpunk-muted leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ 
                    opacity: 1,
                    boxShadow: "0 0 20px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05)"
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      
      {onOpenRegistration && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-cyberpunk-muted mb-4">Still have questions? Feel free to contact us or register now!</p>
          <motion.button
            onClick={onOpenRegistration}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 25px rgba(0, 255, 255, 0.4), 0 0 35px rgba(255, 0, 255, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
            className="btn-cyberpunk inline-flex items-center relative overflow-hidden group"
          >
            {/* Button background glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyberpunk-cyan/20 to-cyberpunk-magenta/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
            />
            
            <UserPlus className="h-5 w-5 mr-2 relative z-10 group-hover:drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]" />
            <span className="relative z-10 group-hover:text-glow-cyan">Register for the Hackathon</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};