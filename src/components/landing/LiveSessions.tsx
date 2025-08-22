import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Video, MapPin } from 'lucide-react';

const upcomingSessions = [
  {
    id: 1,
    title: 'First Aid Workshop',
    instructor: 'Dr. Sarah Williams',
    instructorImage: 'https://www.tripoheal.com/img/doctor_image/dr-naresh-trehan.webp',
    date: 'Tomorrow',
    time: '5:00 PM IST',
    duration: '90 mins',
    participants: 147,
    maxParticipants: 200,
    type: 'Live Workshop',
    category: 'Emergency Care',
    description: 'Learn essential first aid techniques including CPR, wound care, and emergency response.',
    image: 'https://images.pexels.com/photos/6749813/pexels-photo-6749813.jpeg'
  },
  {
    id: 2,
    title: 'Nutrition Masterclass',
    instructor: 'Nutritionist Priya Patel',
    instructorImage: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    date: 'Dec 28',
    time: '7:30 PM IST',
    duration: '60 mins',
    participants: 89,
    maxParticipants: 150,
    type: 'Interactive Session',
    category: 'Nutrition',
    description: 'Discover evidence-based nutrition strategies for optimal health and energy.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'
  },
  {
    id: 3,
    title: 'Mental Health Support Group',
    instructor: 'Dr. Raj Kumar',
    instructorImage: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    date: 'Dec 30',
    time: '6:00 PM IST',
    duration: '45 mins',
    participants: 234,
    maxParticipants: 300,
    type: 'Support Group',
    category: 'Mental Health',
    description: 'Safe space for discussing mental health challenges and coping strategies.',
    image: 'https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg'
  }
];

export default function LiveSessions() {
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
            Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Sessions</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Join expert-led workshops, support groups, and interactive learning sessions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {upcomingSessions.map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl overflow-hidden hover:border-teal-500/50 transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={session.image}
                  alt={session.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
                
                {/* Live Badge */}
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  {session.type}
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-teal-300 px-3 py-1 rounded-full text-sm font-medium">
                  {session.category}
                </div>

                {/* Participants Counter */}
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span className="font-mono">{session.participants}/{session.maxParticipants}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">
                  {session.title}
                </h3>

                {/* Instructor */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={session.instructorImage}
                    alt={session.instructor}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-slate-300 text-sm">{session.instructor}</span>
                </div>

                <p className="text-slate-400 mb-6 leading-relaxed text-sm">
                  {session.description}
                </p>

                {/* Session Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-slate-300 text-sm">
                    <Calendar className="h-4 w-4 text-teal-400" />
                    <span>{session.date}</span>
                    <Clock className="h-4 w-4 text-teal-400 ml-2" />
                    <span>{session.time}</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-slate-300 text-sm">
                    <Video className="h-4 w-4 text-teal-400" />
                    <span>{session.duration} session</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>Seats filled</span>
                    <span>{Math.round((session.participants / session.maxParticipants) * 100)}%</span>
                  </div>
                  <div className="bg-slate-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(session.participants / session.maxParticipants) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full"
                    ></motion.div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-2xl font-bold hover:shadow-lg hover:shadow-teal-500/25 transition-shadow"
                >
                  Join Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-black text-teal-400 mb-2">150+</div>
              <div className="text-slate-300">Sessions This Month</div>
            </div>
            <div>
              <div className="text-3xl font-black text-emerald-400 mb-2">12k+</div>
              <div className="text-slate-300">Active Participants</div>
            </div>
            <div>
              <div className="text-3xl font-black text-cyan-400 mb-2">50+</div>
              <div className="text-slate-300">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-black text-teal-400 mb-2">24/7</div>
              <div className="text-slate-300">Community Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}