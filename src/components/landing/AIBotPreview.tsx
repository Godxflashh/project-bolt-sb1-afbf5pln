import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageCircle, Send } from 'lucide-react';

const sampleConversation = [
  {
    id: 1,
    type: 'user',
    message: 'How do I check if someone is having a heart attack?',
    time: '2m ago'
  },
  {
    id: 2,
    type: 'bot',
    message: 'Here are the key signs to watch for: chest pain, shortness of breath, nausea, and cold sweats. If you suspect a heart attack, call emergency services immediately and consider giving aspirin if the person is conscious and not allergic.',
    time: '2m ago'
  },
  {
    id: 3,
    type: 'user',
    message: 'What should I do while waiting for help?',
    time: '1m ago'
  },
  {
    id: 4,
    type: 'bot',
    message: 'Keep the person calm and seated. Loosen tight clothing. If they become unconscious and stop breathing, begin CPR. Stay with them and be ready to provide information to emergency responders.',
    time: '1m ago'
  }
];

export default function AIBotPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % sampleConversation.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Main AI Bot Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black text-white mb-6">
              AI Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Assistant</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12">
              Get instant answers to your health questions from our AI-powered assistant, trained on verified medical knowledge
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Chat Preview */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-xl">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">SUSHRUTA AI</h3>
                  <p className="text-sm text-emerald-400">Online • Ready to help</p>
                </div>
              </div>

              <div className="space-y-4 h-96 overflow-y-auto mb-4">
                {sampleConversation.slice(0, currentMessage + 1).map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs px-4 py-3 rounded-2xl ${
                      msg.type === 'user' 
                        ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white' 
                        : 'bg-slate-700 text-slate-200'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.message}</p>
                      <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Ask a health question..."
                  className="flex-1 bg-slate-700 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 p-3 rounded-xl"
                >
                  <Send className="h-5 w-5 text-white" />
                </motion.button>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-xl">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">24/7 Availability</h4>
                  <p className="text-slate-300">Get health guidance anytime, anywhere with our AI assistant</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-xl">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Verified Information</h4>
                  <p className="text-slate-300">All responses are based on verified medical knowledge and best practices</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-3 rounded-xl">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Privacy First</h4>
                  <p className="text-slate-300">Your health conversations are private and secure</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-teal-500/25 w-full"
              >
                Try AI Assistant
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Chat Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative bg-gradient-to-r from-teal-500 to-emerald-500 p-4 rounded-full shadow-2xl shadow-teal-500/25"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
          <MessageCircle className="relative h-8 w-8 text-white" />
          
          {/* Notification Badge */}
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
            1
          </div>
        </motion.button>
      </motion.div>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 border border-slate-700 rounded-3xl w-full max-w-md h-96 md:h-auto shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-xl">
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold">SUSHRUTA AI</h3>
                      <p className="text-sm text-emerald-400">How can I help you today?</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <div className="bg-slate-700 p-4 rounded-2xl mb-4">
                  <p className="text-white text-sm">
                    Hi! I'm your AI health assistant. I can help you with health questions, first aid guidance, and wellness tips. What would you like to know?
                  </p>
                </div>

                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Ask me about health..."
                    className="flex-1 bg-slate-700 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 p-3 rounded-xl"
                  >
                    <Send className="h-5 w-5 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}