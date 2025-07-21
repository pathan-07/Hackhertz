import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, CheckCircle, ChevronRight } from 'lucide-react';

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
    if (item.completed) return <CheckCircle className="h-5 w-5 text-green-400" />;
    return <Calendar className="h-5 w-5 text-blue-400" />;
  };

  return (
    <div className="relative">
      <div className="space-y-4">
        {items.map((item, index) => {
          const isExpanded = expandedItem === index;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Connection line */}
              {index < items.length - 1 && (
                <div className="absolute top-10 left-5 w-0.5 bg-white/20 h-12" />
              )}

              <div
                className="flex items-start space-x-4 cursor-pointer"
                onClick={() => setExpandedItem(isExpanded ? null : index)}
              >
                {/* Timeline node */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-white/10 border border-white/20">
                  {getIcon(item)}
                </div>

                {/* Content card */}
                <motion.div
                  className="glassmorphism-dark p-4 flex-1 border border-white/10 hover:border-white/20 transition-colors"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-medium text-white">
                          {item.event}
                        </h3>
                        {item.completed && (
                          <CheckCircle className="h-4 w-4 text-green-400" />
                        )}
                      </div>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="text-blue-400 text-sm">
                          {item.date}
                        </span>
                        <div className="flex items-center text-white/60 text-sm">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{item.time.split(' ')[0]}</span>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="h-4 w-4 text-white/70" />
                    </motion.div>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 mt-3 border-t border-white/10">
                          <p className="text-white/80 text-sm leading-relaxed">
                            {item.time}
                          </p>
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
    </div>
  );
};