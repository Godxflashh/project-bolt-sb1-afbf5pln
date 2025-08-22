import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Video, MapPin, Star, Play } from 'lucide-react';

const upcomingSessions = [
  {
    id: 1,
    title: 'Advanced CPR Techniques',
    instructor: 'Dr. Sarah Williams',
    instructorImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
    date: 'Today',
    time: '3:00 PM IST',
    duration: '90 mins',
    participants: 89,
    maxParticipants: 100,
    type: 'Live Workshop',
    category: 'Emergency Care',
    difficulty: 'Advanced',
    rating: 4.9,
    status: 'starting-soon',
    image: 'https://images.pexels.com/photos/6749813/pexels-photo-6749813.jpeg'
  },
  {
    id: 2,
    title: 'Nutrition for Mental Health',
    instructor: 'Dr. Priya Patel',
    instructorImage: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    date: 'Tomorrow',
    time: '7:30 PM IST',
    duration: '60 mins',
    participants: 156,
    maxParticipants: 200,
    type: 'Interactive Session',
    category: 'Nutrition',
    difficulty: 'Intermediate',
    rating: 4.8,
    status: 'registered',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'
  },
  {
    id: 3,
    title: 'Mindfulness & Stress Management',
    instructor: 'Dr. Raj Kumar',
    instructorImage: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    date: 'Dec 30',
    time: '6:00 PM IST',
    duration: '45 mins',
    participants: 234,
    maxParticipants: 300,
    type: 'Support Group',
    category: 'Mental Health',
    difficulty: 'Beginner',
    rating: 4.7,
    status: 'available',
    image: 'https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg'
  },
  {
    id: 4,
    title: 'Home Fitness Essentials',
    instructor: 'Fitness Coach Maya',
    instructorImage: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg',
    date: 'Jan 2',
    time: '8:00 AM IST',
    duration: '75 mins',
    participants: 78,
    maxParticipants: 150,
    type: 'Practical Demo',
    category: 'Fitness',
    difficulty: 'Beginner',
    rating: 4.6,
    status: 'available',
    image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg'
  }
];

const statusConfig = {
  'starting-soon': {
    color: 'bg-red-500',
    text: 'Starting Soon',
    textColor: 'text-red-400',
    bgColor: 'bg-red-500/10'
  },
  'registered': {
    color: 'bg-emerald-500',
    text: 'Registered',
    textColor: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10'
  },
  'available': {
    color: 'bg-blue-500',
    text: 'Available',
    textColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10'
  }
};

export default function UpcomingSessions() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-3xl font-bold text-white">Upcoming Sessions</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-2 rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-teal-500/25 transition-shadow"
        >
          View All Sessions
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {upcomingSessions.map((session, index) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden hover:border-teal-500/50 transition-all duration-300 group"
          >
            {/* Session Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={session.image}
                alt={session.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
              
              {/* Status Badge */}
              <div className={`absolute top-4 left-4 ${statusConfig[session.status].bgColor} border border-opacity-30 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1`}>
                <div className={`w-2 h-2 ${statusConfig[session.status].color} rounded-full ${session.status === 'starting-soon' ? 'animate-pulse' : ''}`}></div>
                <span className={statusConfig[session.status].textColor}>{statusConfig[session.status].text}</span>
              </div>

              {/* Category & Difficulty */}
              <div className="absolute top-4 right-4 flex gap-2">
                <span className="bg-black/70 backdrop-blur-sm text-teal-300 px-2 py-1 rounded-lg text-xs font-medium">
                  {session.category}
                </span>
                <span className="bg-black/70 backdrop-blur-sm text-slate-300 px-2 py-1 rounded-lg text-xs">
                  {session.difficulty}
                </span>
              </div>

              {/* Quick Action Button */}
              {session.status === 'starting-soon' && (
                <div className="absolute bottom-4 right-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-2xl"
                  >
                    <Play className="h-5 w-5 text-slate-900 ml-0.5" />
                  </motion.button>
                </div>
              )}

              {/* Participants Counter */}
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span className="font-mono">{session.participants}/{session.maxParticipants}</span>
              </div>
            </div>

            <div className="p-6">
              {/* Title & Rating */}
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors leading-tight">
                  {session.title}
                </h4>
                <div className="flex items-center gap-1 ml-4">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-slate-300 text-sm font-mono">{session.rating}</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={session.instructorImage}
                  alt={session.instructor}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <span className="text-slate-300 text-sm font-medium">{session.instructor}</span>
                  <div className="text-xs text-slate-500">{session.type}</div>
                </div>
              </div>

              {/* Session Details */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <Calendar className="h-4 w-4 text-teal-400" />
                  <span>{session.date}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <Clock className="h-4 w-4 text-teal-400" />
                  <span>{session.time}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <Video className="h-4 w-4 text-teal-400" />
                  <span>{session.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <MapPin className="h-4 w-4 text-teal-400" />
                  <span>Online</span>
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
                    animate={{ width: `${(session.participants / session.maxParticipants) * 100}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full"
                  ></motion.div>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  session.status === 'registered'
                    ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/30'
                    : session.status === 'starting-soon'
                    ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-lg hover:shadow-red-500/25'
                    : 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-teal-500/25'
                }`}
              >
                {session.status === 'registered' 
                  ? '✓ Registered - Join Session' 
                  : session.status === 'starting-soon' 
                  ? 'Join Now - Starting Soon!' 
                  : 'Register Now'
                }
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Session Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-8"
      >
        <h4 className="text-xl font-bold text-white mb-6 text-center">This Month's Activity</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-black text-teal-400 mb-2">12</div>
            <div className="text-slate-300 text-sm">Sessions Attended</div>
          </div>
          <div>
            <div className="text-3xl font-black text-emerald-400 mb-2">34h</div>
            <div className="text-slate-300 text-sm">Learning Hours</div>
          </div>
          <div>
            <div className="text-3xl font-black text-cyan-400 mb-2">5</div>
            <div className="text-slate-300 text-sm">Certificates Earned</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-400 mb-2">4.8</div>
            <div className="text-slate-300 text-sm">Average Rating</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}