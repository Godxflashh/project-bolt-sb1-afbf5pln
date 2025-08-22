import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Activity, Stethoscope, Apple, Dumbbell } from 'lucide-react';

const skills = [
  {
    id: 1,
    title: 'First Aid & CPR',
    description: 'Learn life-saving emergency response techniques',
    icon: Heart,
    image: 'https://images.pexels.com/photos/6749813/pexels-photo-6749813.jpeg',
    students: '12.5k',
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 2,
    title: 'Mental Health',
    description: 'Mindfulness, stress management, and wellness',
    icon: Brain,
    image: 'https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg',
    students: '8.2k',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 3,
    title: 'Nutrition & Diet',
    description: 'Healthy eating habits and meal planning',
    icon: Apple,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    students: '15.7k',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 4,
    title: 'Medical Skills',
    description: 'Basic medical procedures and health monitoring',
    icon: Stethoscope,
    image: 'https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg',
    students: '6.8k',
    color: 'from-teal-500 to-cyan-500'
  },
  {
    id: 5,
    title: 'Fitness & Exercise',
    description: 'Physical wellness and exercise routines',
    icon: Dumbbell,
    image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg',
    students: '22.1k',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    id: 6,
    title: 'Wellness Monitoring',
    description: 'Track vital signs and health metrics',
    icon: Activity,
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg',
    students: '9.3k',
    color: 'from-blue-500 to-indigo-500'
  }
];

export default function TrendingSkills() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Skills</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Discover the most popular health skills being learned and shared in our community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl overflow-hidden hover:border-teal-500/50 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={skill.image}
                    alt={skill.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  <div className={`absolute top-4 right-4 bg-gradient-to-r ${skill.color} p-3 rounded-xl`}>
                    <skill.icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">
                    {skill.title}
                  </h3>
                  <p className="text-slate-400 mb-4 leading-relaxed">
                    {skill.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 font-mono">
                      {skill.students} learners
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all"
                    >
                      Learn More
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}