import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Twitter, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const footerSections = [
  {
    title: 'Platform',
    links: [
      { name: 'How it Works', href: '#' },
      { name: 'Features', href: '#' },
      { name: 'Pricing', href: '#' },
      { name: 'Success Stories', href: '#' }
    ]
  },
  {
    title: 'Community',
    links: [
      { name: 'Health Professionals', href: '#' },
      { name: 'Support Groups', href: '#' },
      { name: 'Live Sessions', href: '#' },
      { name: 'Discussion Forums', href: '#' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Health Library', href: '#' },
      { name: 'Emergency Guides', href: '#' },
      { name: 'Wellness Tips', href: '#' },
      { name: 'Research Center', href: '#' }
    ]
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press Kit', href: '#' },
      { name: 'Contact', href: '#' }
    ]
  }
];

const socialLinks = [
  { icon: Twitter, href: '#', color: 'hover:text-blue-400' },
  { icon: Facebook, href: '#', color: 'hover:text-blue-600' },
  { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
  { icon: Linkedin, href: '#', color: 'hover:text-blue-700' }
];

const contactInfo = [
  { icon: Mail, text: 'hello@sushruta.health' },
  { icon: Phone, text: '+91 9876 543 210' },
  { icon: MapPin, text: 'Mumbai, Maharashtra, India' }
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-20 px-6 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-3 rounded-2xl">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white">SUSHRUTA</h3>
                  <p className="text-sm text-teal-400">Health skills for everyone</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 leading-relaxed mb-8 max-w-md">
                Empowering communities with trusted health knowledge through verified expertise, 
                cultural sensitivity, and privacy-first technology. Building a healthier world, one skill at a time.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <div key={index} className="flex items-center gap-3 text-slate-400">
                    <contact.icon className="h-4 w-4 text-teal-400" />
                    <span className="text-sm">{contact.text}</span>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-8">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`bg-slate-800 hover:bg-slate-700 p-3 rounded-xl transition-colors ${social.color}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
            >
              <h4 className="text-white font-bold text-lg mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 mb-16"
        >
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Stay Updated</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Get the latest health tips, community updates, and expert insights delivered to your inbox weekly
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-slate-700 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-teal-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-500/25 transition-shadow"
              >
                Subscribe
              </motion.button>
            </div>

            <p className="text-xs text-slate-400 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="pt-8 border-t border-slate-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="text-slate-400 text-sm">
              © 2024 SUSHRUTA. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex gap-8">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                Cookie Policy
              </a>
            </div>

            {/* Closing Tagline */}
            <div className="text-slate-400 text-sm text-center md:text-right">
              <span className="text-teal-400">Health skills for everyone, everywhere.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}