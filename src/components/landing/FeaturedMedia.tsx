import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Eye } from 'lucide-react';

const mediaStories = [
  {
    id: 1,
    title: 'Learn CPR in 2 Minutes',
    description: 'Essential life-saving technique everyone should know',
    image: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg',
    duration: '2:15',
    views: '245k',
    type: 'video'
  },
  {
    id: 2,
    title: 'Best Diet Tips for Heart Health',
    description: 'Nutrition expert shares proven strategies',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg',
    duration: '4:32',
    views: '189k',
    type: 'video'
  },
  {
    id: 3,
    title: 'Stress Management Guide',
    description: 'Simple techniques for daily wellness',
    image: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    duration: '3:28',
    views: '156k',
    type: 'video'
  },
  {
    id: 4,
    title: 'Emergency First Aid Kit',
    description: 'Essential items every home needs',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
    duration: '5:12',
    views: '267k',
    type: 'video'
  },
  {
    id: 5,
    title: 'Yoga for Beginners',
    description: '10-minute morning routine',
    image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    duration: '10:45',
    views: '312k',
    type: 'video'
  },
  {
    id: 6,
    title: 'Mental Health Check-in',
    description: 'Daily practices for wellbeing',
    image: 'https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg',
    duration: '6:18',
    views: '198k',
    type: 'video'
  }
];

export default function FeaturedMedia() {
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
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Stories</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Watch expert-led tutorials and real stories from our community members
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl overflow-hidden hover:border-teal-500/50 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-2xl"
                    >
                      <Play className="h-8 w-8 text-slate-900 ml-1" />
                    </motion.div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <Clock className="h-3 w-3 text-white" />
                    <span className="text-white text-xs font-mono">{story.duration}</span>
                  </div>

                  {/* Views Badge */}
                  <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <Eye className="h-3 w-3 text-white" />
                    <span className="text-white text-xs font-mono">{story.views}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-600 text-white px-8 py-4 rounded-2xl font-semibold hover:border-teal-500/50 hover:bg-slate-700/50 transition-all"
          >
            Load More Stories
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}