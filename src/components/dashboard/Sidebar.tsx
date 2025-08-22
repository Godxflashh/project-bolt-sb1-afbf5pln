import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, MessageCircle, Users, BookOpen, Calendar, BarChart3, Settings, LogOut, Heart, Menu, X, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { icon: BarChart3, label: 'Dashboard', path: '/dashboard', active: true },
  { icon: MessageCircle, label: 'Ask Bot', path: '/dashboard/bot' },
  { icon: Users, label: 'Community', path: '/dashboard/community' },
  { icon: BookOpen, label: 'Skills', path: '/dashboard/skills' },
  { icon: Calendar, label: 'Sessions', path: '/dashboard/sessions' },
  { icon: FileText, label: 'Reports', path: '/dashboard/reports' },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' }
];

export default function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <>
      {/* Mobile/Desktop Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed top-6 left-6 z-50 bg-slate-800/80 backdrop-blur-xl border border-slate-600 p-3 rounded-xl hover:border-teal-500/50 transition-all"
      >
        {isCollapsed ? (
          <Menu className="h-6 w-6 text-white" />
        ) : (
          <X className="h-6 w-6 text-white" />
        )}
      </motion.button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCollapsed(true)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: isCollapsed ? -300 : 0 }}
          exit={{ x: -300 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed left-0 top-0 bottom-0 w-80 bg-slate-800/95 backdrop-blur-xl border-r border-slate-700 p-6 z-40 overflow-y-auto"
        >
          {/* Logo */}
          <Link to="/" onClick={() => setIsCollapsed(true)}>
            <div className="flex items-center gap-3 mb-12 mt-16">
              <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-2 rounded-xl">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white">SUSHRUTA</h2>
                <p className="text-xs text-teal-400">Health Dashboard</p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="space-y-2 mb-12">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path} onClick={() => setIsCollapsed(true)}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-500/20 to-emerald-500/20 text-teal-300 border border-teal-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-teal-400 rounded-full"></div>
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="bg-slate-700/50 rounded-2xl p-4 mb-8">
            <div className="text-center mb-4">
              <h4 className="text-white font-bold text-lg">Welcome back!</h4>
              <p className="text-teal-400 text-sm">Ready to learn today?</p>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg"
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="text-white font-semibold">Dr. Raj Patel</h4>
                <p className="text-slate-400 text-sm">Community Leader</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Level 5</span>
                <span className="text-teal-400">2,340 XP</span>
              </div>
              <div className="bg-slate-600 rounded-full h-2">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full w-3/4"></div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <Link to="/" onClick={() => setIsCollapsed(true)}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-all"
              >
                <Home className="h-5 w-5" />
                <span>Back to Home</span>
              </motion.button>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}