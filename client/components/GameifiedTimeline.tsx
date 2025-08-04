import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, CheckCircle, ChevronRight, Zap } from 'lucide-react';

interface TimelineItem {
  date: string;
  event: string;
  time: string;
  completed: boolean;
  icon?: React.ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const getIcon = (item: TimelineItem) => {
    if (item.icon) return item.icon;
    if (item.completed) return <CheckCircle className="h-5 w-5 text-cyberpunk-green drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]" />;
    return <Calendar className="h-5 w-5 text-cyberpunk-cyan drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]" />;
  };

  const getTimelineColor = (item: TimelineItem, index: number) => {
    if (item.completed) return 'cyberpunk-green';
    return index % 2 === 0 ? 'cyberpunk-cyan' : 'cyberpunk-magenta';
  };

  return (
    <div className="relative">
      {/* Main neon connecting line */}
      <div className="absolute left-5 top-5 bottom-0 w-0.5 bg-gradient-to-b from-cyberpunk-cyan via-cyberpunk-magenta to-cyberpunk-blue opacity-60 shadow-[0_0_10px_currentColor]" />
      
      <div className="space-y-6">
        {items.map((item, index) => {
          const isExpanded = expandedItem === index;
          const timelineColor = getTimelineColor(item, index);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
              className="relative"
            >
              {/* Neon connecting line segment */}
              {index < items.length - 1 && (
                <div 
                  className={`absolute top-12 left-5 w-0.5 h-8 bg-${timelineColor} opacity-70 shadow-[0_0_8px_currentColor] animate-pulse-slow`}
                  style={{
                    boxShadow: `0 0 8px var(--cyberpunk-${timelineColor.split('-')[1]}), 0 0 16px var(--cyberpunk-${timelineColor.split('-')[1]})`
                  }}
                />
              )}

              <div
                className="flex items-start space-x-6 cursor-pointer group"
                onClick={() => setExpandedItem(isExpanded ? null : index)}
              >
                {/* Enhanced Timeline node with neon glow */}
                <motion.div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 border-2 border-${timelineColor} bg-cyberpunk-dark/80 backdrop-blur-sm`}
                  style={{
                    boxShadow: `0 0 15px var(--cyberpunk-${timelineColor.split('-')[1]}), 0 0 25px var(--cyberpunk-${timelineColor.split('-')[1]}), inset 0 0 10px rgba(26, 11, 46, 0.8)`
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: `0 0 20px var(--cyberpunk-${timelineColor.split('-')[1]}), 0 0 35px var(--cyberpunk-${timelineColor.split('-')[1]}), inset 0 0 15px rgba(26, 11, 46, 0.9)`
                  }}
                  animate={{
                    boxShadow: item.completed 
                      ? `0 0 15px var(--cyberpunk-green), 0 0 25px var(--cyberpunk-green), inset 0 0 10px rgba(26, 11, 46, 0.8)`
                      : `0 0 15px var(--cyberpunk-${timelineColor.split('-')[1]}), 0 0 25px var(--cyberpunk-${timelineColor.split('-')[1]}), inset 0 0 10px rgba(26, 11, 46, 0.8)`
                  }}
                >
                  {getIcon(item)}
                  
                  {/* Pulsing ring effect for active items */}
                  {!item.completed && (
                    <motion.div
                      className={`absolute inset-0 rounded-full border-2 border-${timelineColor} opacity-30`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0, 0.3]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  )}
                </motion.div>

                {/* Enhanced Content card with cyberpunk glassmorphism */}
                <motion.div
                  className={`glassmorphism-${item.completed ? 'green' : 'interactive'} p-6 flex-1 relative overflow-hidden`}
                  whileHover={{ 
                    scale: 1.02,
                    y: -2
                  }}
                  whileTap={{ scale: 0.98 }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Timeline event: ${item.event} on ${item.date} at ${item.time}. ${item.completed ? 'Completed' : 'Upcoming'}. Click to ${isExpanded ? 'collapse' : 'expand'} details.`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedItem(isExpanded ? null : index);
                    }
                  }}
                >
                  {/* Subtle animated background pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyberpunk-cyan/10 to-transparent transform -skew-x-12 animate-pulse-slow" />
                  </div>

                  <div className="flex justify-between items-center relative z-10">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`text-xl font-semibold font-orbitron ${item.completed ? 'text-cyberpunk-green text-glow-green' : 'text-cyberpunk-ghost text-glow-cyan'}`}>
                          {item.event}
                        </h3>
                        {item.completed && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                          >
                            <CheckCircle className="h-5 w-5 text-cyberpunk-green drop-shadow-[0_0_10px_rgba(0,255,65,0.8)]" />
                          </motion.div>
                        )}
                        {!item.completed && (
                          <Zap className="h-4 w-4 text-cyberpunk-cyan animate-pulse" />
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <span className={`text-sm font-medium px-3 py-1 rounded-full border ${item.completed ? 'text-cyberpunk-green border-cyberpunk-green/30 bg-cyberpunk-green/10' : 'text-cyberpunk-cyan border-cyberpunk-cyan/30 bg-cyberpunk-cyan/10'}`}>
                          {item.date}
                        </span>
                        <div className="flex items-center text-cyberpunk-muted text-sm">
                          <Clock className="h-3 w-3 mr-2 text-cyberpunk-blue" />
                          <span className="font-mono">{item.time.split(' ')[0]}</span>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                      className="ml-4"
                    >
                      <ChevronRight className={`h-5 w-5 ${item.completed ? 'text-cyberpunk-green' : 'text-cyberpunk-cyan'} drop-shadow-[0_0_5px_currentColor]`} />
                    </motion.div>
                  </div>

                  {/* Enhanced Expanded content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        transition={{ 
                          duration: 0.4,
                          type: "spring",
                          stiffness: 100,
                          damping: 20
                        }}
                        className="overflow-hidden"
                      >
                        <div className={`pt-4 mt-4 border-t border-gradient-to-r ${item.completed ? 'from-cyberpunk-green/30 via-cyberpunk-green/50 to-cyberpunk-green/30' : 'from-cyberpunk-cyan/30 via-cyberpunk-cyan/50 to-cyberpunk-cyan/30'}`}>
                          <div className="glassmorphism-dark p-4 rounded-lg">
                            <p className="text-cyberpunk-ghost/90 text-sm leading-relaxed font-inter">
                              <span className="text-cyberpunk-cyan font-semibold">Full Schedule:</span> {item.time}
                            </p>
                            {item.completed && (
                              <div className="mt-3 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-cyberpunk-green animate-pulse" />
                                <span className="text-cyberpunk-green text-xs font-medium">Event Completed</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* End marker with special glow effect */}
      <motion.div 
        className="absolute left-5 bottom-0 w-2 h-2 rounded-full bg-cyberpunk-magenta"
        style={{
          boxShadow: '0 0 15px var(--cyberpunk-magenta), 0 0 25px var(--cyberpunk-magenta)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};