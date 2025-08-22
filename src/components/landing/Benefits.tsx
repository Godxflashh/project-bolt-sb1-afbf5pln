import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Heart, Globe, Clock, Award } from 'lucide-react';

const benefits = [
  {
    id: 1,
    icon: Shield,
    title: 'Verified Skills',
    description: 'All health information is reviewed by certified medical professionals to ensure accuracy and safety.',
    color: 'from-emerald-500 to-teal-500',
    stats: '99.8% accuracy rate'
  },
  {
    id: 2,
    icon: Users,
    title: 'Privacy-First',
    description: 'Your health data and personal information are protected with end-to-end encryption and strict privacy controls.',
    color: 'from-blue-500 to-indigo-500',
    stats: 'HIPAA compliant'
  },
  {
    id: 3,
    icon: Heart,
    title: 'Trusted Community',
    description: 'Connect with verified healthcare professionals and experienced community members who genuinely care about your wellbeing.',
    color: 'from-red-500 to-pink-500',
    stats: '50k+ trusted members'
  },
  {
    id: 4,
    icon: Globe,
    title: 'Culturally Relevant',
    description: 'Health advice and practices tailored to diverse cultural backgrounds and regional healthcare needs.',
    color: 'from-purple-500 to-violet-500',
    stats: '25+ countries'
  },
  {
    id: 5,
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock access to health resources, AI assistance, and community support whenever you need it.',
    color: 'from-orange-500 to-yellow-500',
    stats: 'Always available'
  },
  {
    id: 6,
    icon: Award,
    title: 'Evidence-Based',
    description: 'All recommendations are backed by peer-reviewed research and current medical guidelines.',
    color: 'from-cyan-500 to-teal-500',
    stats: '1000+ studies referenced'
  }
];

export default function Benefits() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">SUSHRUTA</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Built with trust, privacy, and community at its core - designed for the future of health education
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, rotateX: 5 }}
              className="group"
            >
              <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-teal-500/50 transition-all duration-300 h-full">
                {/* Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${benefit.color} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className={`bg-gradient-to-r ${benefit.color} p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                      <benefit.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-teal-400 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      {benefit.description}
                    </p>
                    
                    {/* Stats Badge */}
                    <div className={`inline-block bg-gradient-to-r ${benefit.color} bg-opacity-10 border border-opacity-20 px-4 py-2 rounded-full`}>
                      <span className="text-sm font-semibold bg-gradient-to-r bg-clip-text text-transparent" style={{
                        backgroundImage: `linear-gradient(to right, ${benefit.color.includes('emerald') ? '#10b981, #14b8a6' : 
                                                                   benefit.color.includes('blue') ? '#3b82f6, #6366f1' :
                                                                   benefit.color.includes('red') ? '#ef4444, #ec4899' :
                                                                   benefit.color.includes('purple') ? '#8b5cf6, #7c3aed' :
                                                                   benefit.color.includes('orange') ? '#f97316, #eab308' :
                                                                   '#06b6d4, #14b8a6'})`
                      }}>
                        {benefit.stats}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">Trusted by Healthcare Professionals</h3>
            <p className="text-slate-300">Endorsed by leading medical institutions and organizations worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-emerald-400 mb-2">500+</div>
              <div className="text-slate-300">Medical Professionals</div>
              <div className="text-sm text-slate-400 mt-1">Verified experts</div>
            </div>
            <div>
              <div className="text-4xl font-black text-teal-400 mb-2">50k+</div>
              <div className="text-slate-300">Community Members</div>
              <div className="text-sm text-slate-400 mt-1">Active learners</div>
            </div>
            <div>
              <div className="text-4xl font-black text-cyan-400 mb-2">1M+</div>
              <div className="text-slate-300">Questions Answered</div>
              <div className="text-sm text-slate-400 mt-1">Reliable responses</div>
            </div>
            <div>
              <div className="text-4xl font-black text-blue-400 mb-2">25</div>
              <div className="text-slate-300">Countries</div>
              <div className="text-sm text-slate-400 mt-1">Global reach</div>
            </div>
          </div>

          {/* Certifications */}
          <div className="flex justify-center items-center gap-8 mt-12 pt-8 border-t border-slate-700">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Shield className="h-4 w-4 text-emerald-400" />
              <span>ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Shield className="h-4 w-4 text-blue-400" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Shield className="h-4 w-4 text-purple-400" />
              <span>SOC 2 Type II</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}