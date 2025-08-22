import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar, RadialBarChart, RadialBar } from 'recharts';
import { TrendingUp, Activity, Users, Brain, Heart, Target } from 'lucide-react';

const skillsData = [
  { name: 'First Aid', value: 35, color: '#14b8a6', students: 1250 },
  { name: 'Mental Health', value: 25, color: '#8b5cf6', students: 890 },
  { name: 'Nutrition', value: 20, color: '#f97316', students: 720 },
  { name: 'Exercise', value: 15, color: '#06b6d4', students: 540 },
  { name: 'Other', value: 5, color: '#64748b', students: 180 }
];

const engagementData = [
  { month: 'Jan', questions: 120, sessions: 45, community: 89 },
  { month: 'Feb', questions: 180, sessions: 52, community: 95 },
  { month: 'Mar', questions: 250, sessions: 68, community: 112 },
  { month: 'Apr', questions: 320, sessions: 78, community: 134 },
  { month: 'May', questions: 410, sessions: 89, community: 156 },
  { month: 'Jun', questions: 480, sessions: 95, community: 178 }
];

const learningProgressData = [
  { subject: 'CPR', completed: 95, total: 100 },
  { subject: 'Nutrition', completed: 78, total: 100 },
  { subject: 'Mental Health', completed: 82, total: 100 },
  { subject: 'First Aid', completed: 91, total: 100 },
  { subject: 'Wellness', completed: 65, total: 100 }
];

const healthMetricsData = [
  { name: 'Overall Health', value: 85, color: '#14b8a6' },
  { name: 'Learning Progress', value: 78, color: '#8b5cf6' },
  { name: 'Community Impact', value: 92, color: '#f97316' },
  { name: 'Knowledge Score', value: 87, color: '#06b6d4' }
];

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
      {/* Skills Distribution */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/30 transition-all"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-xl">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            Popular Skills
          </h3>
          <div className="text-sm text-slate-400 font-mono">3,580 total learners</div>
        </div>
        
        <div className="h-64 mb-6">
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

        <div className="space-y-3">
          {skillsData.map((skill, index) => (
            <div key={skill.name} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
              <div className="flex items-center gap-3">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: skill.color }}
                ></div>
                <span className="text-slate-300 font-medium">{skill.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 text-sm font-mono">{skill.students} students</span>
                <span className="text-white font-bold">{skill.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Engagement Trends */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/30 transition-all"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-2 rounded-xl">
              <Activity className="h-5 w-5 text-white" />
            </div>
            Activity Trends
          </h3>
          <div className="text-sm text-emerald-400 font-semibold">+67% this month</div>
        </div>
        
        <div className="h-64 mb-6">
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
                dataKey="questions" 
                stroke="#14b8a6" 
                strokeWidth={3}
                dot={{ fill: '#14b8a6', strokeWidth: 2, r: 4 }}
                name="Questions"
              />
              <Line 
                type="monotone" 
                dataKey="sessions" 
                stroke="#8b5cf6" 
                strokeWidth={3}
                dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                name="Sessions"
              />
              <Line 
                type="monotone" 
                dataKey="community" 
                stroke="#f97316" 
                strokeWidth={3}
                dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
                name="Community"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
            <div className="w-3 h-3 bg-teal-400 rounded-full mx-auto mb-2"></div>
            <div className="text-white font-bold text-lg">480</div>
            <div className="text-slate-400 text-sm">Questions</div>
          </div>
          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
            <div className="w-3 h-3 bg-purple-400 rounded-full mx-auto mb-2"></div>
            <div className="text-white font-bold text-lg">95</div>
            <div className="text-slate-400 text-sm">Sessions</div>
          </div>
          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
            <div className="w-3 h-3 bg-orange-400 rounded-full mx-auto mb-2"></div>
            <div className="text-white font-bold text-lg">178</div>
            <div className="text-slate-400 text-sm">Community</div>
          </div>
        </div>
      </motion.div>

      {/* Learning Progress */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/30 transition-all"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-xl">
              <Brain className="h-5 w-5 text-white" />
            </div>
            Learning Progress
          </h3>
          <div className="text-sm text-slate-400 font-mono">82% average</div>
        </div>

        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={learningProgressData} layout="horizontal">
              <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis type="category" dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Bar dataKey="completed" fill="#14b8a6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {learningProgressData.map((item, index) => (
            <div key={item.subject} className="flex items-center justify-between">
              <span className="text-slate-300 font-medium">{item.subject}</span>
              <div className="flex items-center gap-3">
                <div className="w-24 bg-slate-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.completed}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full"
                  ></motion.div>
                </div>
                <span className="text-white font-mono text-sm w-12">{item.completed}%</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Health Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/30 transition-all"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 p-2 rounded-xl">
              <Heart className="h-5 w-5 text-white" />
            </div>
            Health Metrics
          </h3>
          <div className="text-sm text-slate-400 font-mono">Overall: 86/100</div>
        </div>

        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="80%" data={healthMetricsData}>
              <RadialBar dataKey="value" cornerRadius={10} fill="#14b8a6" />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {healthMetricsData.map((metric, index) => (
            <div key={metric.name} className="p-4 bg-slate-700/30 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: metric.color }}
                ></div>
                <span className="text-slate-300 text-sm font-medium">{metric.name}</span>
              </div>
              <div className="text-2xl font-bold text-white">{metric.value}/100</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}