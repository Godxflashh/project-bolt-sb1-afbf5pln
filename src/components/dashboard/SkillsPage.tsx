import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search, Filter, Play, Clock, Users, Star, Award } from 'lucide-react';

const skillCategories = [
  { name: 'All', count: 156 },
  { name: 'Emergency Care', count: 45 },
  { name: 'Mental Health', count: 32 },
  { name: 'Nutrition', count: 28 },
  { name: 'Exercise', count: 25 },
  { name: 'Preventive Care', count: 26 }
];

const skills = [
  {
    id: 1,
    title: 'CPR & Basic Life Support',
    description: 'Learn life-saving cardiopulmonary resuscitation techniques',
    instructor: 'Dr. Rajesh Kumar',
    instructorImage: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    image: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg',
    category: 'Emergency Care',
    duration: '45 mins',
    students: 1250,
    rating: 4.9,
    difficulty: 'Beginner',
    progress: 0
  },
  {
    id: 2,
    title: 'Stress Management Techniques',
    description: 'Practical methods to manage daily stress and anxiety',
    instructor: 'Dr. Priya Sharma',
    instructorImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
    image: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    category: 'Mental Health',
    duration: '30 mins',
    students: 890,
    rating: 4.8,
    difficulty: 'Beginner',
    progress: 65
  },
  {
    id: 3,
    title: 'Healthy Indian Cooking',
    description: 'Traditional recipes with modern nutritional insights',
    instructor: 'Chef Meera Patel',
    instructorImage: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg',
    category: 'Nutrition',
    duration: '60 mins',
    students: 720,
    rating: 4.7,
    difficulty: 'Intermediate',
    progress: 30
  },
  {
    id: 4,
    title: 'Home Yoga Practice',
    description: 'Daily yoga routines for flexibility and mental peace',
    instructor: 'Yoga Guru Amit Singh',
    instructorImage: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    image: 'https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg',
    category: 'Exercise',
    duration: '40 mins',
    students: 540,
    rating: 4.6,
    difficulty: 'Beginner',
    progress: 0
  }
];

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-xl">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Health Skills</h1>
              <p className="text-slate-400">Learn from verified healthcare professionals</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search health skills..."
              className="w-full bg-slate-800/50 text-white placeholder-slate-400 pl-10 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {skillCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                  selectedCategory === category.name
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white'
                }`}
              >
                {category.name}
                <span className="text-xs bg-slate-700 px-2 py-1 rounded-full">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all group"
            >
              {/* Skill Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={skill.image}
                  alt={skill.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full">
                    <Play className="h-8 w-8 text-slate-900 ml-1" />
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-emerald-500/20 backdrop-blur-sm text-emerald-300 px-3 py-1 rounded-full text-sm">
                  {skill.category}
                </div>

                {/* Difficulty Badge */}
                <div className="absolute top-4 right-4 bg-slate-800/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  {skill.difficulty}
                </div>
              </div>

              <div className="p-6">
                {/* Title & Rating */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {skill.title}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-slate-300 text-sm">{skill.rating}</span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  {skill.description}
                </p>

                {/* Instructor */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={skill.instructorImage}
                    alt={skill.instructor}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-slate-300 text-sm">{skill.instructor}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-slate-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{skill.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{skill.students}</span>
                  </div>
                </div>

                {/* Progress Bar (if started) */}
                {skill.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-slate-400 mb-2">
                      <span>Progress</span>
                      <span>{skill.progress}%</span>
                    </div>
                    <div className="bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-green-500 h-full rounded-full"
                        style={{ width: `${skill.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-xl font-bold transition-all ${
                    skill.progress > 0
                      ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/30'
                      : 'bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:shadow-lg hover:shadow-emerald-500/25'
                  }`}
                >
                  {skill.progress > 0 ? 'Continue Learning' : 'Start Learning'}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Your Learning Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-emerald-400 mb-2">12</div>
              <div className="text-slate-300">Skills Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">156h</div>
              <div className="text-slate-300">Learning Hours</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-400 mb-2">8</div>
              <div className="text-slate-300">Certificates</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">4.8</div>
              <div className="text-slate-300">Average Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}