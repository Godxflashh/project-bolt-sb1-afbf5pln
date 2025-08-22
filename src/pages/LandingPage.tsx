import React from 'react';
import HeroSection from '../components/landing/HeroSection';
import AIBotPreview from '../components/landing/AIBotPreview';
import FeaturedMedia from '../components/landing/FeaturedMedia';
import CommunityFeed from '../components/landing/CommunityFeed';
import LiveSessions from '../components/landing/LiveSessions';
import HealthTip from '../components/landing/HealthTip';
import MiniQuiz from '../components/landing/MiniQuiz';
import Badges from '../components/landing/Badges';
import Testimonials from '../components/landing/Testimonials';
import DashboardPreview from '../components/landing/DashboardPreview';
import Benefits from '../components/landing/Benefits';
import Footer from '../components/landing/Footer';
import TickerScroll from '../components/ui/TickerScroll';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 relative">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/3 w-64 h-64 bg-teal-500/8 rounded-full blur-3xl"></div>
      </div>

      <HeroSection />
      <AIBotPreview />
      <FeaturedMedia />
      <CommunityFeed />
      <LiveSessions />
      <HealthTip />
      <MiniQuiz />
      <Badges />
      <Testimonials />
      <DashboardPreview />
      <Benefits />
      <TickerScroll />
      <Footer />
    </div>
  );
}