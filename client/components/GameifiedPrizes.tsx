import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Gift, Award, UserPlus } from 'lucide-react';

interface PrizesProps {
  onOpenRegistration?: () => void;
}

export const Prizes: React.FC<PrizesProps> = ({ onOpenRegistration }) => {
  const prizes = [
    {
      title: "1st Prize",
      icon: <Trophy className="h-10 w-10" />,
      color: "from-yellow-400 to-amber-600",
      description: "The winning team will receive amazing rewards and recognition!",
      details: [
        "Cash Prize (TBD)",
        "Winner Certificates",
        "Exclusive Swag Kits",
        "Internship Opportunities"
      ]
    },
    {
      title: "2nd Prize",
      icon: <Award className="h-10 w-10" />,
      color: "from-blue-400 to-indigo-600",
      description: "Runner-up teams will be rewarded for their outstanding efforts!",
      details: [
        "Cash Prize (TBD)",
        "Runner-up Certificates",
        "Tech Gadgets",
        "Special Recognition"
      ]
    },
    {
      title: "Special Awards",
      icon: <Gift className="h-10 w-10" />,
      color: "from-purple-400 to-pink-600",
      description: "Special category winners will receive unique prizes!",
      details: [
        "Most Innovative Solution",
        "Best Technical Implementation",
        "Best UI/UX Design",
        "People's Choice Award"
      ]
    }
  ];

  return (
    <div className="space-y-12">
      <div className="grid md:grid-cols-3 gap-8">
        {prizes.map((prize, index) => (
          <motion.div
            key={prize.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="glassmorphism-dark p-8 text-center border border-white/10"
          >
            <div className="mx-auto mb-6 w-20 h-20 rounded-full flex items-center justify-center bg-white/10">
              <div className="text-white">
                {prize.icon}
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-3">
              <span className={`bg-gradient-to-r ${prize.color} bg-clip-text text-transparent`}>
                {prize.title}
              </span>
            </h3>

            <p className="text-white/70 mb-4">
              {prize.description}
            </p>

            <div className="pt-4 mt-4 border-t border-white/10">
              <ul className="space-y-2 text-left">
                {prize.details.map((detail, i) => (
                  <li
                    key={i}
                    className="flex items-center text-white/80 text-sm"
                  >
                    <div className="w-2 h-2 bg-white/40 rounded-full mr-3 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
      
      {onOpenRegistration && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.button
            onClick={onOpenRegistration}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg flex items-center"
          >
            <UserPlus className="h-5 w-5 mr-2" />
            Register Now to Win
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};