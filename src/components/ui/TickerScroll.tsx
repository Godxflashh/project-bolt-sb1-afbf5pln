import React from 'react';
import { motion } from 'framer-motion';

const healthSkills = [
  '🩺 Learn Stethoscope',
  '🍎 Healthy Nutrition',
  '🧘‍♀️ Mindful Yoga',
  '🚑 Emergency Response',
  '💊 Safe Medication',
  '🏃‍♂️ Daily Fitness',
  '🧠 Mental Wellness',
  '❤️ Heart Health',
  '🦷 Dental Hygiene',
  '👁️ Vision Care',
  '🤱 Maternal Support',
  '🧒 Child Health',
  '🦴 Bone Strength',
  '🫁 Breathing Techniques',
  '🩹 First Aid Skills',
  '💉 Vaccination Info',
  '🧪 Health Testing',
  '📊 Wellness Tracking',
  '🏥 Healthcare Access',
  '👨‍⚕️ Expert Advice'
];

export default function TickerScroll() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-sm border-t border-slate-700 py-3 overflow-hidden z-40">
      <motion.div
        animate={{
          x: [0, -2000]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear"
          }
        }}
        className="flex whitespace-nowrap"
      >
        {/* First set */}
        {healthSkills.map((skill, index) => (
          <span
            key={`first-${index}`}
            className="inline-flex items-center text-slate-400 text-sm mx-6 font-medium"
          >
            {skill}
          </span>
        ))}
        
        {/* Duplicate set for seamless loop */}
        {healthSkills.map((skill, index) => (
          <span
            key={`second-${index}`}
            className="inline-flex items-center text-slate-400 text-sm mx-6 font-medium"
          >
            {skill}
          </span>
        ))}
      </motion.div>
    </div>
  );
}