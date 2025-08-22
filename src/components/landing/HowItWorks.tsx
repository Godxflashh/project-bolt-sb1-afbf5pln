import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, CheckCircle, Users, ArrowRight } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: UserPlus,
    title: 'Post a Skill',
    description: 'Share your health knowledge or ask for help from the community. Whether you\'re a medical professional or someone with life experience, your insights matter.',
    image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    id: 2,
    icon: CheckCircle,
    title: 'Get Verified',
    description: 'Our expert community reviews and verifies the accuracy of shared knowledge to ensure everyone receives reliable, evidence-based health information.',
    image: 'https://images.pexels.com/photos/6749813/pexels-photo-6749813.jpeg',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    id: 3,
    icon: Users,
    title: 'Join Community',
    description: 'Connect with like-minded individuals, participate in live sessions, and build lasting relationships centered around health and wellness.',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
    color: 'from-purple-500 to-pink-500'
  }
];

export default function HowItWorks() {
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
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Works</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Join our community in three simple steps and start making a difference in health education
          </p>
        </motion.div>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`bg-gradient-to-r ${step.color} p-4 rounded-2xl`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-slate-700 text-teal-400 font-mono text-lg px-3 py-1 rounded-full">
                      Step {step.id}
                    </span>
                    {index < steps.length - 1 && (
                      <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <ArrowRight className="h-6 w-6 text-slate-400" />
                      </motion.div>
                    )}
                  </div>
                </div>

                <h3 className="text-4xl font-bold text-white mb-6">
                  {step.title}
                </h3>

                <p className="text-xl text-slate-300 leading-relaxed mb-8">
                  {step.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`bg-gradient-to-r ${step.color} text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-${step.color.split('-')[1]}-500/25 transition-shadow`}
                >
                  Get Started
                </motion.button>
              </div>

              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="relative group"
                >
                  {/* Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  
                  <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl overflow-hidden">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                    
                    {/* Step Number Overlay */}
                    <div className="absolute top-6 left-6">
                      <div className={`bg-gradient-to-r ${step.color} text-white text-2xl font-black w-12 h-12 rounded-full flex items-center justify-center`}>
                        {step.id}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-24"
        >
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-12">
            <h3 className="text-4xl font-bold text-white mb-6">
              Ready to Make a Difference?
            </h3>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of healthcare professionals and community members who are sharing knowledge and saving lives every day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-teal-500/25"
              >
                Share Your Knowledge
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-700/50 hover:bg-slate-600/50 backdrop-blur-xl border border-slate-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all"
              >
                Learn Something New
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}