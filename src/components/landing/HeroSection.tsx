import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MessageCircle, Users, Heart, Globe, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const greetings = [
  "नमस्ते", // Hindi
  "Hello", // English
  "வணக்கம்", // Tamil
  "স্বাগতম", // Bengali
  "مرحبا", // Arabic
  "Hola", // Spanish
  "Bonjour", // French
  "こんにちは", // Japanese
  "안녕하세요", // Korean
  "Здравствуйте" // Russian
];

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'es', name: 'Español', flag: '🇪🇸' }
];

export default function HeroSection() {
  const [currentGreeting, setCurrentGreeting] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentGreeting((prev) => (prev + 1) % greetings.length);
        setIsTyping(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-br from-slate-900 via-black to-slate-800">
      {/* Subtle Medical Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2310b981' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Subtle Gradient Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/3 w-64 h-64 bg-teal-500/8 rounded-full blur-3xl"></div>
      </div>

      {/* Language Selector */}
      <div className="absolute top-6 right-6 z-30">
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-xl border border-slate-600 text-white px-4 py-2 rounded-xl font-medium hover:border-emerald-500/50 transition-all"
          >
            <Globe className="h-4 w-4" />
            <span>{languages.find(lang => lang.code === selectedLanguage)?.flag}</span>
            <span className="hidden sm:inline">{languages.find(lang => lang.code === selectedLanguage)?.name}</span>
          </motion.button>

          {showLanguageDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full right-0 mt-2 bg-slate-800/95 backdrop-blur-xl border border-slate-600 rounded-xl overflow-hidden shadow-2xl min-w-48"
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSelectedLanguage(lang.code);
                    setShowLanguageDropdown(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-slate-700/50 transition-colors text-left"
                >
                  <span className="text-lg">{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <div className="relative z-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            {/* Project Name */}
            <div className="mb-8">
              <h1 className="text-6xl md:text-7xl font-black text-white mb-4 font-heading">
                SUSHRUTA
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
            </div>

            {/* Animated Greeting */}
            <div className="mb-8">
              <motion.div
                key={currentGreeting}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isTyping ? 1 : 0, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400 mb-4 h-16 flex items-center"
              >
                {greetings[currentGreeting]}
              </motion.div>
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed max-w-2xl">
              Empowering communities with trusted healthcare, skills, and real-time support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl shadow-emerald-500/25"
                >
                  Sign Up
                </motion.button>
              </Link>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-slate-800/80 backdrop-blur-xl border border-slate-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-700/80 transition-all"
              >
                Login
              </motion.button>
            </div>
          </motion.div>

          {/* Right Side - Search & Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Logo Icon */}
            <div className="flex justify-center lg:justify-start mb-8">
              <div className="bg-gradient-to-r from-emerald-500 to-green-500 p-6 rounded-3xl shadow-2xl shadow-emerald-500/25">
                <Heart className="h-16 w-16 text-white" />
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <div className="relative bg-slate-800/80 backdrop-blur-xl border border-slate-600 rounded-2xl p-2 flex items-center shadow-2xl">
                <Search className="text-slate-400 ml-4 mr-3 h-6 w-6" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What health skill do you want to learn today?"
                  className="flex-1 bg-transparent text-white placeholder-slate-400 outline-none text-lg py-4"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-4 rounded-xl font-semibold"
                >
                  Search
                </motion.button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-800/50 backdrop-blur-xl border border-slate-600 text-white p-4 rounded-xl hover:border-emerald-500/50 transition-all flex items-center gap-3"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" />
                <span className="font-medium">Ask Question</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-800/50 backdrop-blur-xl border border-slate-600 text-white p-4 rounded-xl hover:border-emerald-500/50 transition-all flex items-center gap-3"
              >
                <Users className="h-5 w-5 text-green-400" />
                <span className="font-medium">Join Community</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Chatbot Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative bg-gradient-to-r from-emerald-500 to-green-500 p-4 rounded-full shadow-2xl shadow-emerald-500/25 group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
          <MessageCircle className="relative h-8 w-8 text-white" />
          
          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-slate-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap">
              Ask Sushruta
            </div>
          </div>
        </motion.button>
      </motion.div>
    </section>
  );
}