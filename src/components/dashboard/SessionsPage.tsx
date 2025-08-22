import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Video, MapPin, Star, Plus, Filter } from 'lucide-react';

const sessions = [
  {
    id: 1,
    title: 'Advanced CPR Workshop',
    instructor: 'Dr. Rajesh Kumar',
    instructorImage: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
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
    image: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg',
    price: 'Free'
  },
  {
    id: 2,
    title: 'Nutrition for Mental Health',
    instructor: 'Dr. Priya Sharma',
    instructorImage: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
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
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg',
    price: '₹299'
  },
  {
    id: 3,
    title: 'Mindfulness & Stress Relief',
    instructor: 'Yoga Guru Amit Singh',
    instructorImage: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    date: 'Dec 30',
    time: '6:00 PM IST',
    duration: '45 mins',
    participants: 234,
    maxParticipants: 300,
    type: 'Group Session',
    category: 'Mental Health',
    difficulty: 'Beginner',
    rating: 4.7,
    status: 'available',
    image: 'https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg',
    price: 'Free'
  }
];

const statusConfig = {
  'starting-soon': { color: 'bg-red-500', text: 'Starting Soon', textColor: 'text-red-400' },
  'registered': { color: 'bg-emerald-500', text: 'Registered', textColor: 'text-emerald-400' },
  'available': { color: 'bg-blue-500', text: 'Available', textColor: 'text-blue-400' }
};

export default function SessionsPage() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const filters = ['All', 'Registered', 'Available', 'Completed'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-xl">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Live Sessions</h1>
                <p className="text-slate-400">Join expert-led health workshops and discussions</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            >
              <Plus className="h-5 w-5" />
              Schedule Session
            </motion.button>
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                  selectedFilter === filter
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Session Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-400">24</div>
            <div className="text-slate-400 text-sm">Sessions Attended</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400">156h</div>
            <div className="text-slate-400 text-sm">Learning Hours</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-teal-400">12</div>
            <div className="text-slate-400 text-sm">Certificates</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-400">4.9</div>
            <div className="text-slate-400 text-sm">Average Rating</div>
          </div>
        </motion.div>

        {/* Sessions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sessions.map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all group"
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
                <div className={`absolute top-4 left-4 ${statusConfig[session.status].textColor} bg-slate-800/70 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1`}>
                  <div className={`w-2 h-2 ${statusConfig[session.status].color} rounded-full ${session.status === 'starting-soon' ? 'animate-pulse' : ''}`}></div>
                  {statusConfig[session.status].text}
                </div>

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {session.price}
                </div>

                {/* Participants */}
                <div className="absolute bottom-4 left-4 bg-slate-800/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span>{session.participants}/{session.maxParticipants}</span>
                </div>
              </div>

              <div className="p-6">
                {/* Title & Rating */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {session.title}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-slate-300 text-sm">{session.rating}</span>
                  </div>
                </div>

                {/* Category & Difficulty */}
                <div className="flex gap-2 mb-4">
                  <span className="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-lg text-xs">
                    {session.category}
                  </span>
                  <span className="bg-slate-700 text-slate-300 px-2 py-1 rounded-lg text-xs">
                    {session.difficulty}
                  </span>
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
                <div className="grid grid-cols-2 gap-3 mb-4 text-slate-400 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-emerald-400" />
                    <span>{session.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-400" />
                    <span>{session.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-emerald-400" />
                    <span>{session.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    <span>Online</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>Seats filled</span>
                    <span>{Math.round((session.participants / session.maxParticipants) * 100)}%</span>
                  </div>
                  <div className="bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-500 h-full rounded-full"
                      style={{ width: `${(session.participants / session.maxParticipants) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-xl font-bold transition-all ${
                    session.status === 'registered'
                      ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/30'
                      : session.status === 'starting-soon'
                      ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-lg hover:shadow-red-500/25'
                      : 'bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:shadow-lg hover:shadow-emerald-500/25'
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
      </div>
    </div>
  );
}