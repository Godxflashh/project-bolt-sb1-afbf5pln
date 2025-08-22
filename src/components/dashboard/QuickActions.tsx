import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, BookOpen, Users, Calendar, Search, Plus } from 'lucide-react';

const quickActions = [
  {
    title: 'Ask Question',
    description: 'Get instant health advice',
    icon: MessageCircle,
    color: 'from-teal-500 to-emerald-500',
    action: 'ask'
  },
  {
    title: 'Browse Skills',
    description: 'Explore health topics',
    icon: BookOpen,
    color: 'from-blue-500 to-cyan-500',
    action: 'browse'
  },
  {
    title: 'Join Community',
    description: 'Connect with others',
    icon: Users,
    color: 'from-purple-500 to-indigo-500',
    action: 'community'
  },
  {
    title: 'Schedule Session',
    description: 'Book a live session',
    icon: Calendar,
    color: 'from-orange-500 to-red-500',
    action: 'schedule'
  }
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="mb-12"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">Quick Actions</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-slate-700/50 hover:bg-slate-600/50 p-2 rounded-xl transition-colors"
        >
          <Plus className="h-5 w-5 text-slate-300" />
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-300 text-left group"
          >
            <div className={`bg-gradient-to-r ${action.color} p-3 rounded-xl mb-4 w-fit group-hover:scale-110 transition-transform`}>
              <action.icon className="h-6 w-6 text-white" />
            </div>
            
            <h4 className="text-lg font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
              {action.title}
            </h4>
            
            <p className="text-slate-400 text-sm">
              {action.description}
            </p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}