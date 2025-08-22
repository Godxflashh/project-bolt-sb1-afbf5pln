import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, MessageCircle, Award, Activity, Heart } from 'lucide-react';

const insights = [
  {
    title: 'Questions Answered',
    value: '12,452',
    change: '+23%',
    icon: MessageCircle,
    color: 'text-teal-400'
  },
  {
    title: 'Community Members',
    value: '50,847',
    change: '+18%',
    icon: Users,
    color: 'text-emerald-400'
  },
  {
    title: 'Skills Shared',
    value: '3,291',
    change: '+31%',
    icon: Award,
    color: 'text-cyan-400'
  },
  {
    title: 'Active Sessions',
    value: '156',
    change: '+12%',
    icon: Activity,
    color: 'text-blue-400'
  }
];

export default function HealthInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="mb-12"
    >
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl font-bold text-white flex items-center gap-3">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 p-3 rounded-xl">
              <Heart className="h-6 w-6 text-white" />
            </div>
            Health Insights
          </h3>
          <div className="text-sm text-slate-400 font-mono">Real-time data</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-slate-700/50 p-4 rounded-2xl">
                  <insight.icon className={`h-8 w-8 ${insight.color}`} />
                </div>
              </div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`text-4xl font-black ${insight.color} mb-2`}
              >
                {insight.value}
              </motion.div>
              
              <div className="text-slate-300 font-medium mb-2">{insight.title}</div>
              
              <div className="flex items-center justify-center gap-1 text-emerald-400 text-sm">
                <TrendingUp className="h-3 w-3" />
                <span>{insight.change}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Rings */}
        <div className="flex justify-center">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                stroke="#374151"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                stroke="url(#healthGradient)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={314}
                initial={{ strokeDashoffset: 314 }}
                animate={{ strokeDashoffset: 314 - (314 * 0.85) }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-black text-teal-400">85%</div>
                <div className="text-xs text-slate-400">Health Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}