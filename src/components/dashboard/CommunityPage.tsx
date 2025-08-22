import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MessageCircle, Heart, Share2, Plus, Search, Filter, CheckCircle } from 'lucide-react';

const communityPosts = [
  {
    id: 1,
    author: {
      name: 'Dr. Priya Sharma',
      avatar: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
      verified: true,
      title: 'Cardiologist, AIIMS Delhi'
    },
    content: 'Quick tip for heart health: Include 30 minutes of brisk walking daily. It can reduce heart disease risk by 35%. Start small - even 10 minutes helps!',
    timestamp: '2 hours ago',
    likes: 127,
    comments: 23,
    shares: 8,
    category: 'Heart Health'
  },
  {
    id: 2,
    author: {
      name: 'Rahul Kumar',
      avatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
      verified: false,
      title: 'Community Member'
    },
    content: 'How do I manage work stress? I work 12-hour shifts and feeling overwhelmed. Any techniques that actually work for busy professionals?',
    timestamp: '4 hours ago',
    likes: 43,
    comments: 12,
    shares: 3,
    category: 'Mental Health',
    replies: [
      {
        author: 'Dr. Anjali Patel',
        content: 'Try the 4-7-8 breathing technique during breaks. Also, practice micro-meditations - just 2 minutes between tasks can help reset your mind.',
        verified: true
      }
    ]
  },
  {
    id: 3,
    author: {
      name: 'Nurse Meera Singh',
      avatar: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
      verified: true,
      title: 'ICU Nurse, Fortis Hospital'
    },
    content: 'PSA: Please check your medicine expiry dates regularly. I see too many patients using expired medications. When in doubt, consult your pharmacist!',
    timestamp: '6 hours ago',
    likes: 89,
    comments: 15,
    shares: 12,
    category: 'General Health'
  }
];

export default function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Heart Health', 'Mental Health', 'General Health', 'Nutrition', 'Exercise'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-3 rounded-xl">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Community</h1>
                <p className="text-slate-400">Connect with healthcare professionals and patients</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            >
              <Plus className="h-5 w-5" />
              New Post
            </motion.button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search community posts..."
                className="w-full bg-slate-800/50 text-white placeholder-slate-400 pl-10 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-800/50 text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-400">50k+</div>
            <div className="text-slate-400 text-sm">Members</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400">1.2k+</div>
            <div className="text-slate-400 text-sm">Doctors</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-teal-400">25k+</div>
            <div className="text-slate-400 text-sm">Posts</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-400">98%</div>
            <div className="text-slate-400 text-sm">Satisfaction</div>
          </div>
        </motion.div>

        {/* Posts */}
        <div className="space-y-6">
          {communityPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 hover:border-emerald-500/30 transition-all"
            >
              {/* Author Info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-white font-bold">{post.author.name}</h4>
                      {post.author.verified && (
                        <CheckCircle className="h-4 w-4 text-emerald-400" />
                      )}
                    </div>
                    <p className="text-slate-400 text-sm">{post.author.title}</p>
                    <p className="text-slate-500 text-xs">{post.timestamp}</p>
                  </div>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-sm">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <p className="text-slate-200 leading-relaxed mb-4">{post.content}</p>

              {/* Replies */}
              {post.replies && (
                <div className="mb-4 ml-4 border-l-2 border-slate-700 pl-4">
                  {post.replies.map((reply, replyIndex) => (
                    <div key={replyIndex} className="bg-slate-700/30 rounded-xl p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-white font-semibold text-sm">{reply.author}</span>
                        {reply.verified && <CheckCircle className="h-3 w-3 text-emerald-400" />}
                      </div>
                      <p className="text-slate-300 text-sm">{reply.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Engagement */}
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors">
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-green-400 transition-colors">
                  <Share2 className="h-5 w-5" />
                  <span className="text-sm">{post.shares}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}