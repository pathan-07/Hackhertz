import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownCard() {
  // Set target date to January 30, 2025 (example date)
  const targetDate = new Date("2025-01-30T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glassmorphism-dark p-6 max-w-md mx-auto"
    >
      {/* Header */}
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-3 h-3 bg-hackathon-green rounded-full"></div>
        <h3 className="text-white font-poppins font-semibold">
          Registration Closes In:
        </h3>
      </div>

      {/* Countdown Grid */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="bg-gradient-to-br from-hackathon-purple to-hackathon-blue rounded-lg p-4 text-center"
          >
            <motion.div
              key={unit.value}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-3xl font-bold font-poppins text-white mb-1"
            >
              {unit.value.toString().padStart(2, "0")}
            </motion.div>
            <div className="text-xs text-white/70 font-medium uppercase tracking-wide">
              {unit.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Message */}
      <p className="text-center text-white/60 text-sm">
        Don't miss your chance to participate in India's largest hackathon!
      </p>
    </motion.div>
  );
}
