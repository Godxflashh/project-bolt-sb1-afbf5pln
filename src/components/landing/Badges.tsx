import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Target, Heart, Users, Trophy, Shield, BookOpen } from 'lucide-react';

const badges = [
  {
    id: 1,
    name: 'Top Learner',
    description: 'Completed 10+ health courses',
    icon: BookOpen,
    gradient: 'from-blue-500 to-indigo-500',
    progress: 100,
    earned: true,
    earnedDate: '2 days ago'
  },
  {
    id: 2,
    name: 'Trusted Teacher',
    description: 'Shared 50+ helpful answers',
    icon: Star,
    gradient: 'from-yellow-500 to-orange-500',
    progress: 100,
    earned: true,
    earnedDate: '1 week ago'
  },
  {
    id: 3,
    name: 'Community Helper',
    description: 'Helped 100+ community members',
    icon: Heart,
    gradient: 'from-red-500 to-pink-500',
    progress: 85,
    earned: false,
    requiredActions: 15
  },
  {
    id: 4,
    name: 'First Aid Expert',
    description: 'Master of emergency response',
    icon: Shield,
    gradient: 'from-emerald-500 to-teal-500',
    progress: 100,
    earned: true,
    earnedDate: '3 days ago'
  },
  {
    id: 5,
    name: 'Wellness Champion',
    description: '30-day health streak',
    icon: Target,
    gradient: 'from-purple-500 to-violet-500',
    progress: 73,
    earned: false,
    requiredActions: 8
  },
  {
    id: 6,
    name: 'Community Leader',
    description: 'Top contributor this month',
    icon: Trophy,
    gradient: 'from-amber-500 to-yellow-500',
    progress: 60,
    earned: false,
    requiredActions: 12
  }
];

export default function Badges() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            Achievement <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Badges</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Earn badges as you learn, teach, and contribute to the health community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, rotateX: 5 }}
              className="group"
            >
              <div className={`relative bg-slate-800/50 backdrop-blur-xl border rounded-3xl overflow-hidden transition-all duration-300 ${
                badge.earned 
                  ? 'border-teal-500/50 hover:border-teal-400' 
                  : 'border-slate-700 hover:border-slate-600'
              }`}>
                
                {/* Badge Glow Effect for Earned Badges */}
                {badge.earned && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${badge.gradient} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                )}

                <div className="relative p-8">
                  {/* Badge Icon */}
                  <div className="flex justify-center mb-6">
                    <div className={`relative ${badge.earned ? 'animate-pulse' : ''}`}>
                      <div className={`absolute inset-0 bg-gradient-to-r ${badge.gradient} rounded-full blur-lg ${
                        badge.earned ? 'opacity-50' : 'opacity-20'
                      } transition-opacity`}></div>
                      <div className={`relative bg-gradient-to-r ${badge.gradient} p-6 rounded-full ${
                        badge.earned ? '' : 'grayscale'
                      } transition-all duration-300`}>
                        <badge.icon className="h-10 w-10 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Badge Info */}
                  <div className="text-center mb-6">
                    <h3 className={`text-2xl font-bold mb-3 ${
                      badge.earned ? 'text-white' : 'text-slate-400'
                    } transition-colors`}>
                      {badge.name}
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      {badge.description}
                    </p>

                    {badge.earned ? (
                      <div className="flex items-center justify-center gap-2 text-teal-400 text-sm">
                        <Award className="h-4 w-4" />
                        <span>Earned {badge.earnedDate}</span>
                      </div>
                    ) : (
                      <div className="text-slate-400 text-sm">
                        {badge.requiredActions} more actions needed
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-slate-400 mb-2">
                      <span>Progress</span>
                      <span>{badge.progress}%</span>
                    </div>
                    <div className="bg-slate-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${badge.progress}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`bg-gradient-to-r ${badge.gradient} h-full rounded-full`}
                      ></motion.div>
                    </div>
                  </div>

                  {/* Action Button */}
                  {badge.earned ? (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-gradient-to-r from-teal-500/20 to-emerald-500/20 border border-teal-500/30 text-teal-300 py-3 rounded-2xl font-semibold text-center"
                    >
                      ✓ Earned
                    </motion.div>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 text-slate-300 py-3 rounded-2xl font-semibold transition-colors"
                    >
                      View Requirements
                    </motion.button>
                  )}
                </div>

                {/* Sparkle Effect for Earned Badges */}
                {badge.earned && (
                  <div className="absolute top-4 right-4">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="text-yellow-400"
                    >
                      ✨
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badge Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">Your Badge Progress</h3>
            <p className="text-slate-300">Keep learning and contributing to unlock more achievements</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-teal-400 mb-2">3</div>
              <div className="text-slate-300">Badges Earned</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-400 mb-2">3</div>
              <div className="text-slate-300">In Progress</div>
            </div>
            <div>
              <div className="text-4xl font-black text-cyan-400 mb-2">79%</div>
              <div className="text-slate-300">Average Progress</div>
            </div>
            <div>
              <div className="text-4xl font-black text-teal-400 mb-2">#42</div>
              <div className="text-slate-300">Community Rank</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}