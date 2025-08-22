import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Heart, Share2, Clock, CheckCircle } from 'lucide-react';

const communityPosts = [
  {
    id: 1,
    author: {
      name: 'Dr. Anita Sharma',
      avatar: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
      verified: true,
      title: 'Cardiologist'
    },
    content: 'Quick tip: If someone is having chest pain, have them sit down and chew an aspirin slowly. This can help thin the blood while waiting for emergency help. Always call 911 first!',
    timestamp: '2 hours ago',
    likes: 127,
    comments: 23,
    shares: 8,
    category: 'Emergency Care'
  },
  {
    id: 2,
    author: {
      name: 'Priya Kumar',
      avatar: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
      verified: false,
      title: 'Community Member'
    },
    content: 'How do I manage exam stress? I have boards coming up and feeling overwhelmed. Any techniques that actually work?',
    timestamp: '4 hours ago',
    likes: 43,
    comments: 12,
    shares: 3,
    category: 'Mental Health',
    replies: [
      {
        author: 'Dr. Raj Patel',
        content: 'Try the 4-7-8 breathing technique: inhale for 4 counts, hold for 7, exhale for 8. Also, break study sessions into 25-minute chunks with 5-minute breaks.',
        verified: true
      },
      {
        author: 'Meera Singh',
        content: 'Meditation apps like Headspace really helped me during my CA finals. Just 10 minutes daily made a huge difference!',
        verified: false
      }
    ]
  },
  {
    id: 3,
    author: {
      name: 'Nurse Rohan',
      avatar: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
      verified: true,
      title: 'Registered Nurse'
    },
    content: 'PSA: Please check your medicine expiry dates regularly. I see too many people using expired medications. When in doubt, consult your pharmacist - they\'re amazing resources!',
    timestamp: '6 hours ago',
    likes: 89,
    comments: 15,
    shares: 12,
    category: 'General Health'
  }
];

export default function CommunityFeed() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            Community <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Feed</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Real questions, expert answers, and shared experiences from our health community
          </p>
        </motion.div>

        <div className="space-y-8">
          {communityPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/30 transition-all duration-300"
            >
              {/* Author Info */}
              <div className="flex items-start justify-between mb-6">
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
                        <CheckCircle className="h-4 w-4 text-teal-400" />
                      )}
                    </div>
                    <p className="text-slate-400 text-sm">{post.author.title}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <Clock className="h-4 w-4" />
                  <span>{post.timestamp}</span>
                </div>
              </div>

              {/* Category Badge */}
              <div className="mb-4">
                <span className="bg-gradient-to-r from-teal-500/20 to-emerald-500/20 text-teal-300 px-3 py-1 rounded-full text-sm font-medium">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <p className="text-slate-200 leading-relaxed mb-6 text-lg">
                {post.content}
              </p>

              {/* Replies */}
              {post.replies && (
                <div className="mb-6 ml-4 border-l-2 border-slate-700 pl-6 space-y-4">
                  {post.replies.map((reply, replyIndex) => (
                    <div key={replyIndex} className="bg-slate-700/30 rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-white font-semibold text-sm">{reply.author}</span>
                        {reply.verified && <CheckCircle className="h-3 w-3 text-teal-400" />}
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{reply.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Engagement */}
              <div className="flex items-center gap-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors"
                >
                  <Heart className="h-5 w-5" />
                  <span className="font-mono text-sm">{post.likes}</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="font-mono text-sm">{post.comments}</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-slate-400 hover:text-green-400 transition-colors"
                >
                  <Share2 className="h-5 w-5" />
                  <span className="font-mono text-sm">{post.shares}</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Community CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/20 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-white mb-4">Join the Conversation</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Share your knowledge, ask questions, and help build a healthier community together
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-teal-500/25"
            >
              Ask Your Question
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}