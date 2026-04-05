import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary pt-24 pb-12 border-t border-white/5">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-9xl font-display font-bold text-gradient-accent"
          >
            Let's talk now
          </motion.h2>
          
          <div className="flex gap-6">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ y: -5, color: '#FE6462' }}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 transition-colors"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-display font-bold tracking-tighter">FLOKA</span>
          </div>

          <div className="flex gap-8 text-sm font-mono text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          <p className="text-sm font-mono text-gray-500">
            © 2025 Case-Themes Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
