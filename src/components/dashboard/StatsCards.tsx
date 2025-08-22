import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Award, Users, Activity, TrendingUp, Calendar, Heart, BookOpen } from 'lucide-react';

const statsData = [
  {
    title: 'Questions Answered',
    value: '12,452',
    change: '+23%',
    changeType: 'increase',
    icon: MessageCircle,
    color: 'from-teal-500 to-emerald-500',
    description: 'This month'
  },
  {
    title: 'Skills Taught',
    value: '847',
    change: '+18%',
    changeType: 'increase',
    icon: Award,
    color: 'from-purple-500 to-indigo-500',
    description: 'Total skills shared'
  },
  {
    title: 'Lives Impacted',
    value: '15,730',
    change: '+31%',
    changeType: 'increase',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    description: 'Community reach'
  },
  {
    title: 'Learning Streak',
    value: '42 days',
    change: '+5 days',
    changeType: 'increase',
    icon: Activity,
    color: 'from-orange-500 to-red-500',
    description: 'Current streak'
  },
  {
    title: 'Session Attendance',
    value: '89%',
    change: '+12%',
    changeType: 'increase',
    icon: Calendar,
    color: 'from-emerald-500 to-teal-500',
    description: 'Average attendance'
  },
  {
    title: 'Community Rating',
    value: '4.9/5',
    change: '+0.2',
    changeType: 'increase',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    description: 'User feedback'
  },
  {
    title: 'Courses Completed',
    value: '24',
    change: '+3',
    changeType: 'increase',
    icon: BookOpen,
    color: 'from-violet-500 to-purple-500',
    description: 'This quarter'
  },
  {
    title: 'Knowledge Score',
    value: '8.7/10',
    change: '+1.2',
    changeType: 'increase',
    icon: TrendingUp,
    color: 'from-cyan-500 to-blue-500',
    description: 'Overall performance'
  }
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {statsData.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          whileHover={{ y: -3 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-300 group"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <div className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-lg ${
              stat.changeType === 'increase' 
                ? 'text-emerald-400 bg-emerald-500/10' 
                : 'text-red-400 bg-red-500/10'
            }`}>
              <TrendingUp className={`h-3 w-3 ${stat.changeType === 'decrease' ? 'rotate-180' : ''}`} />
              {stat.change}
            </div>
          </div>

          {/* Value */}
          <div className="mb-2">
            <div className="text-3xl font-black text-white mb-1 group-hover:text-teal-400 transition-colors">
              {stat.value}
            </div>
            <div className="text-slate-400 text-sm font-medium">{stat.title}</div>
          </div>

          {/* Description */}
          <div className="text-xs text-slate-500 font-mono">
            {stat.description}
          </div>

          {/* Progress Bar (for some cards) */}
          {index < 4 && (
            <div className="mt-4">
              <div className="bg-slate-700 rounded-full h-1 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${60 + index * 10}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className={`bg-gradient-to-r ${stat.color} h-full rounded-full`}
                ></motion.div>
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}