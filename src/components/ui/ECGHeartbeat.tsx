import React from 'react';
import { motion } from 'framer-motion';

export default function ECGHeartbeat() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2">
        <svg
          width="100%"
          height="100"
          viewBox="0 0 1200 100"
          className="opacity-10"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0" />
              <stop offset="20%" stopColor="#14b8a6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="1" />
              <stop offset="80%" stopColor="#14b8a6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <motion.path
            d="M0,50 L200,50 L220,20 L240,80 L260,10 L280,90 L300,50 L500,50 L520,30 L540,70 L560,20 L580,80 L600,50 L800,50 L820,25 L840,75 L860,15 L880,85 L900,50 L1200,50"
            stroke="url(#ecgGradient)"
            strokeWidth="2"
            fill="none"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 1, 0],
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.1, 0.9, 1]
            }}
          />
          
          <motion.circle
            r="3"
            fill="#10b981"
            filter="url(#glow)"
            initial={{ x: 0, y: 50 }}
            animate={{ 
              x: [0, 220, 240, 260, 280, 300, 520, 540, 560, 580, 600, 820, 840, 860, 880, 900, 1200],
              y: [50, 20, 80, 10, 90, 50, 30, 70, 20, 80, 50, 25, 75, 15, 85, 50, 50]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </svg>
      </div>
    </div>
  );
}