import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, MessageCircle, Award, Calendar, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const skillsData = [
  { name: 'First Aid', value: 35, color: '#14b8a6' },
  { name: 'Mental Health', value: 25, color: '#8b5cf6' },
  { name: 'Nutrition', value: 20, color: '#f97316' },
  { name: 'Exercise', value: 15, color: '#06b6d4' },
  { name: 'Other', value: 5, color: '#64748b' }
];

const engagementData = [
  { month: 'Jan', value: 120 },
  { month: 'Feb', value: 180 },
  { month: 'Mar', value: 250 },
  { month: 'Apr', value: 320 },
  { month: 'May', value: 410 },
  { month: 'Jun', value: 480 }
];

const statsCards = [
  {
    title: 'Questions Answered',
    value: '12,452',
    change: '+23%',
    icon: MessageCircle,
    color: 'from-teal-500 to-emerald-500'
  },
  {
    title: 'Skills Taught',
    value: '847',
    change: '+18%',
    icon: Award,
    color: 'from-purple-500 to-indigo-500'
  },
  {
    title: 'Lives Impacted',
    value: '15,730',
    change: '+31%',
    icon: Users,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Learning Streak',
    value: '42 days',
    change: '+5 days',
    icon: Activity,
    color: 'from-orange-500 to-red-500'
  }
];

export default function DashboardPreview() {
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
            Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Dashboard</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Track your learning progress, community impact, and health journey with detailed analytics
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statsCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 hover:border-teal-500/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-emerald-400 text-sm font-semibold bg-emerald-500/10 px-2 py-1 rounded-lg">
                  {stat.change}
                </span>
              </div>
              
              <div className="mb-2">
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.title}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Skills Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-xl">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              Popular Skills
            </h3>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={skillsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {skillsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              {skillsData.map((skill, index) => (
                <div key={skill.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: skill.color }}
                  ></div>
                  <span className="text-slate-300 text-sm">{skill.name}</span>
                  <span className="text-slate-400 text-sm font-mono">{skill.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engagement Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-2 rounded-xl">
                <Activity className="h-5 w-5 text-white" />
              </div>
              Community Engagement
            </h3>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engagementData}>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#14b8a6" 
                    strokeWidth={3}
                    dot={{ fill: '#14b8a6', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#14b8a6', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between mt-6 text-sm">
              <span className="text-slate-400">Monthly Active Users</span>
              <span className="text-emerald-400 font-semibold">+67% this month</span>
            </div>
          </motion.div>
        </div>

        {/* Learning Progress Ring */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-12">Your Learning Journey</h3>
          
          <div className="flex justify-center items-center gap-16 flex-wrap">
            {/* Progress Ring */}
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
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={314}
                  initial={{ strokeDashoffset: 314 }}
                  whileInView={{ strokeDashoffset: 314 - (314 * 0.75) }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-black text-teal-400">75%</div>
                  <div className="text-sm text-slate-400">Complete</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-black text-white mb-2">24</div>
                <div className="text-slate-300">Courses Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-emerald-400 mb-2">156h</div>
                <div className="text-slate-300">Learning Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-cyan-400 mb-2">42</div>
                <div className="text-slate-300">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-purple-400 mb-2">8</div>
                <div className="text-slate-300">Certifications</div>
              </div>
            </div>
          </div>

          <Link to="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-teal-500/25 mt-12"
            >
              View Full Dashboard
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}