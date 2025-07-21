import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Award, Sparkles, Zap } from 'lucide-react';

interface JudgeProps {
  judge: {
    name: string;
    title: string;
    image: string;
  };
  index: number;
}

const JudgeCard: React.FC<JudgeProps> = ({ judge, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (!isUnlocked) {
      setIsUnlocked(true);
      setShowAchievement(true);
      setTimeout(() => setShowAchievement(false), 2000);
    }
  };

  // Random expertise areas for judges
  const expertiseAreas = [
    ['AI/ML', 'Cloud Computing', 'System Design'],
    ['Blockchain', 'Web3', 'Smart Contracts'],
    ['UI/UX', 'Product Design', 'Innovation'],
    ['Data Science', 'Big Data', 'Analytics']
  ];

  // Random fun facts about judges
  const funFacts = [
    'Has judged over 20 hackathons',
    'Published 15+ research papers',
    'Mentored 100+ students',
    'Industry experience of 10+ years'
  ];

  return (
    <>
      {/* Achievement notification */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-yellow-500 to-amber-600 text-white px-6 py-3 rounded-xl shadow-xl"
          >
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-white" />
              <span className="font-bold">Judge Profile Unlocked!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="perspective-1000 cursor-pointer relative h-64"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={handleFlip}
      >
        {/* Card container with 3D flip effect */}
        <motion.div
          className="w-full h-full relative preserve-3d"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 70 }}
        >
          {/* Front of card */}
          <motion.div 
            className="glassmorphism-dark p-6 text-center absolute w-full h-full backface-hidden"
            animate={{ 
              boxShadow: isHovered && !isFlipped 
                ? "0 0 30px rgba(59, 130, 246, 0.4)" 
                : "0 0 0px rgba(59, 130, 246, 0)",
              scale: isHovered && !isFlipped ? 1.03 : 1
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Floating emoji with animation */}
            <motion.div 
              className="text-6xl mb-4 relative"
              animate={{ 
                y: isHovered ? [-5, 5, -5] : 0,
                rotate: isHovered ? [-5, 5, -5] : 0
              }}
              transition={{ 
                duration: 2, 
                repeat: isHovered ? Infinity : 0,
                repeatType: "reverse" 
              }}
            >
              {judge.image}
            </motion.div>

            <h3 className="text-lg font-semibold text-white mb-2">
              {judge.name}
            </h3>
            <p className="text-white/70 text-sm">{judge.title}</p>

            {/* Tap to flip indicator */}
            <motion.div
              className="absolute bottom-3 right-3 text-xs text-white/50 flex items-center gap-1"
              animate={{ opacity: isHovered ? 1 : 0 }}
            >
              <Zap className="h-3 w-3" />
              <span>Tap to flip</span>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-white/20"
              animate={{ borderColor: isHovered ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.2)" }}
            />
            <motion.div
              className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-white/20"
              animate={{ borderColor: isHovered ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.2)" }}
            />
          </motion.div>

          {/* Back of card */}
          <motion.div 
            className="glassmorphism-dark p-6 absolute w-full h-full backface-hidden rotateY-180"
            animate={{ 
              boxShadow: isHovered && isFlipped 
                ? "0 0 30px rgba(59, 130, 246, 0.4)" 
                : "0 0 0px rgba(59, 130, 246, 0)",
              scale: isHovered && isFlipped ? 1.03 : 1
            }}
          >
            <div className="h-full flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-white">
                  {judge.name}
                </h3>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Star className="h-5 w-5 text-yellow-400" />
                </motion.div>
              </div>

              {/* Judge expertise */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-blue-400 mb-2">Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {expertiseAreas[index % expertiseAreas.length].map((area, i) => (
                    <motion.span
                      key={area}
                      className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded-full"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
                    >
                      {area}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Fun fact */}
              <div className="mt-auto">
                <h4 className="text-sm font-medium text-purple-400 mb-2">Fun Fact</h4>
                <p className="text-white/70 text-sm italic">
                  "{funFacts[index % funFacts.length]}"
                </p>
              </div>

              {/* Tap to flip back indicator */}
              <motion.div
                className="absolute bottom-3 right-3 text-xs text-white/50 flex items-center gap-1"
                animate={{ opacity: isHovered ? 1 : 0 }}
              >
                <Zap className="h-3 w-3" />
                <span>Tap to flip back</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Unlocked badge */}
        <AnimatePresence>
          {isUnlocked && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -top-2 -right-2 z-10"
            >
              <div className="bg-green-500 text-white rounded-full p-1">
                <Sparkles className="h-4 w-4" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Click effect */}
        <AnimatePresence>
          {isFlipped && (
            <motion.div
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-white/10 rounded-xl pointer-events-none"
            />
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default JudgeCard;