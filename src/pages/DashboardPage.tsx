import React from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import StatsCards from '../components/dashboard/StatsCards';
import Charts from '../components/dashboard/Charts';
import UpcomingSessions from '../components/dashboard/UpcomingSessions';
import QuickActions from '../components/dashboard/QuickActions';
import HealthInsights from '../components/dashboard/HealthInsights';
import TickerScroll from '../components/ui/TickerScroll';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 relative">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      <Sidebar />
      
      <main className="p-6 lg:pl-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 mt-16 lg:mt-8"
          >
            <h1 className="text-4xl font-black text-white mb-2">Health Dashboard</h1>
            <p className="text-slate-400">Track your learning journey and community impact</p>
          </motion.div>
          
          {/* Stats Cards */}
          <StatsCards />
          
          {/* Quick Actions */}
          <QuickActions />
          
          {/* Charts Section */}
          <Charts />
          
          {/* Health Insights */}
          <HealthInsights />
          
          {/* Upcoming Sessions */}
          <UpcomingSessions />
        </div>
      </main>
      
      <TickerScroll />
    </div>
  );
}