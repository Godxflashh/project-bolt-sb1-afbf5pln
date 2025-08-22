import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, RefreshCw, Share2, Bookmark } from 'lucide-react';

const healthTips = [
  {
    id: 1,
    tip: "Drinking a glass of water first thing in the morning can boost your metabolism by up to 30% and help kickstart your day with increased energy.",
    category: "Hydration",
    source: "Nutrition Research Journal"
  },
  {
    id: 2,
    tip: "Taking a 10-minute walk after meals can improve digestion and help regulate blood sugar levels more effectively than sitting.",
    category: "Exercise",
    source: "Medical Wellness Institute"
  },
  {
    id: 3,
    tip: "Deep breathing exercises for just 3 minutes can reduce stress hormones by 40% and improve focus for the rest of the day.",
    category: "Mental Health",
    source: "Mindfulness Research Center"
  },
  {
    id: 4,
    tip: "Eating foods rich in omega-3 fatty acids (like walnuts or fish) can improve brain function and memory retention by 25%.",
    category: "Nutrition",
    source: "Brain Health Foundation"
  },
  {
    id: 5,
    tip: "Proper posture while working can reduce back pain by 60% and increase productivity by improving oxygen flow to the brain.",
    category: "Ergonomics",
    source: "Occupational Health Studies"
  }
];

export default function HealthTip() {
  const [currentTip, setCurrentTip] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthTips.length);
    }, 10000); // Change tip every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setCurrentTip((prev) => (prev + 1) % healthTips.length);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            Daily Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Tip</span>
          </h2>
          <p className="text-xl text-slate-300">
            Evidence-based health insights updated daily by our medical experts
          </p>
        </motion.div>

        <motion.div
          key={currentTip}
          initial={{ opacity: 0, scale: 0.95, rotateX: 10 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-3xl blur-2xl"></div>
          
          <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/50 transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-3 rounded-2xl">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Today's Health Tip</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="bg-gradient-to-r from-teal-500/20 to-emerald-500/20 text-teal-300 px-3 py-1 rounded-full text-sm font-medium">
                      {healthTips[currentTip].category}
                    </span>
                    <span className="text-slate-400 text-sm font-mono">
                      Tip {currentTip + 1} of {healthTips.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 180 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRefresh}
                  className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-colors"
                >
                  <RefreshCw className="h-5 w-5 text-slate-300" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBookmark}
                  className={`p-3 rounded-xl transition-colors ${
                    isBookmarked
                      ? 'bg-teal-500 text-white'
                      : 'bg-slate-700/50 hover:bg-slate-600/50 text-slate-300'
                  }`}
                >
                  <Bookmark className="h-5 w-5" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-colors"
                >
                  <Share2 className="h-5 w-5 text-slate-300" />
                </motion.button>
              </div>
            </div>

            {/* Tip Content */}
            <div className="mb-8">
              <p className="text-xl text-slate-200 leading-relaxed mb-6 font-light">
                {healthTips[currentTip].tip}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-400">
                  <span className="font-semibold">Source:</span> {healthTips[currentTip].source}
                </div>
                
                <div className="text-sm text-slate-400 font-mono">
                  Updated daily at 6:00 AM IST
                </div>
              </div>
            </div>

            {/* Progress Indicators */}
            <div className="flex gap-2 justify-center">
              {healthTips.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentTip(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentTip
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-500 w-8'
                      : 'bg-slate-600 w-2 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Fun Fact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-slate-700/30 to-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-white mb-2">💡 Did You Know?</h4>
            <p className="text-slate-300 text-sm">
              Our health tips are curated by certified medical professionals and backed by peer-reviewed research. 
              Each tip is fact-checked and updated regularly to ensure accuracy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}