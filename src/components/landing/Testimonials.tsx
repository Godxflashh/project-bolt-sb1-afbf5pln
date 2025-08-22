import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    role: 'Emergency Medicine Physician',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
    quote: 'SUSHRUTA has revolutionized how I share medical knowledge with patients and colleagues. The platform makes complex health information accessible to everyone.',
    rating: 5,
    location: 'Mumbai, India'
  },
  {
    id: 2,
    name: 'Rahul Sharma',
    role: 'Community Member',
    image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg',
    quote: 'I learned CPR through SUSHRUTA and actually saved my neighbor\'s life last month. The practical, step-by-step guidance was invaluable in that critical moment.',
    rating: 5,
    location: 'Delhi, India'
  },
  {
    id: 3,
    name: 'Priya Patel',
    role: 'Nutritionist',
    image: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    quote: 'As a nutritionist, I love how SUSHRUTA helps me reach more people with evidence-based dietary advice. The community engagement is incredible.',
    rating: 5,
    location: 'Bangalore, India'
  },
  {
    id: 4,
    name: 'Dr. Amit Kumar',
    role: 'Mental Health Counselor',
    image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg',
    quote: 'The mental health support features have helped countless individuals access resources they might not have found otherwise. It\'s truly making a difference.',
    rating: 5,
    location: 'Chennai, India'
  },
  {
    id: 5,
    name: 'Anita Gupta',
    role: 'Yoga Instructor',
    image: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg',
    quote: 'SUSHRUTA connects me with people who genuinely want to improve their wellness. The platform\'s focus on holistic health aligns perfectly with my teaching philosophy.',
    rating: 5,
    location: 'Pune, India'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Community</span> Says
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Real stories from healthcare professionals and community members who are making a difference
          </p>
        </motion.div>

        <div className="relative">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-emerald-500/10 rounded-3xl blur-3xl"></div>
          
          <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-center"
              >
                {/* Quote Icon */}
                <div className="flex justify-center mb-8">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-4 rounded-full">
                    <Quote className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-2xl md:text-3xl font-light text-slate-200 leading-relaxed mb-12 max-w-4xl mx-auto">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                {/* Rating */}
                <div className="flex justify-center gap-1 mb-8">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-center gap-6">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-teal-500"
                  />
                  <div className="text-left">
                    <h4 className="text-xl font-bold text-white">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-teal-400 font-semibold">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="text-slate-400 text-sm">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrevious}
                className="bg-slate-700/50 hover:bg-slate-600/50 backdrop-blur-sm p-3 rounded-full transition-colors"
              >
                <ChevronLeft className="h-6 w-6 text-white" />
              </motion.button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                className="bg-slate-700/50 hover:bg-slate-600/50 backdrop-blur-sm p-3 rounded-full transition-colors"
              >
                <ChevronRight className="h-6 w-6 text-white" />
              </motion.button>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleDotClick(index)}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 w-8'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Indicator */}
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}></div>
              <span>{isAutoPlaying ? 'Auto-playing' : 'Paused'}</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          <div className="text-center bg-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl p-6">
            <div className="text-4xl font-black text-teal-400 mb-2">50k+</div>
            <div className="text-slate-300">Happy Community Members</div>
          </div>
          <div className="text-center bg-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl p-6">
            <div className="text-4xl font-black text-emerald-400 mb-2">1,200+</div>
            <div className="text-slate-300">Healthcare Professionals</div>
          </div>
          <div className="text-center bg-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl p-6">
            <div className="text-4xl font-black text-cyan-400 mb-2">4.9/5</div>
            <div className="text-slate-300">Average Rating</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}