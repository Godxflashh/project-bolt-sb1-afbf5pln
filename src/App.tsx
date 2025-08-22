import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import BotPage from './components/dashboard/BotPage';
import CommunityPage from './components/dashboard/CommunityPage';
import SkillsPage from './components/dashboard/SkillsPage';
import SessionsPage from './components/dashboard/SessionsPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/bot" element={<BotPage />} />
          <Route path="/dashboard/community" element={<CommunityPage />} />
          <Route path="/dashboard/skills" element={<SkillsPage />} />
          <Route path="/dashboard/sessions" element={<SessionsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;