import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video Placeholder / Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-40 grayscale"
          poster="https://picsum.photos/seed/floka/1920/1080?blur=10"
        >
          <source src="https://floka.casethemes.net/wp-content/uploads/2025/06/home-1-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/20 to-primary" />
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-end">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-accent font-mono tracking-widest uppercase text-sm mb-4">
                // floka studio
              </span>
              <h1 className="text-7xl md:text-9xl font-display font-bold leading-[0.8] tracking-tighter">
                <span className="block text-white">Digital</span>
                <span className="block text-gradient">Studio</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="max-w-md"
            >
              <p className="text-lg text-gray-400 leading-relaxed">
                <span className="text-white font-medium">No cookie-cutter websites. No fluff.</span>
                <br />
                Just real tools and smart strategies to grow your business and elevate your brand.
              </p>
            </motion.div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative group"
            >
              <div className="w-64 h-64 rounded-2xl overflow-hidden border border-white/10 relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
                  alt="Head of Idea"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="mt-6 space-y-1 text-left lg:text-right">
                <p className="text-xs font-mono text-accent uppercase tracking-widest">head of idea</p>
                <h3 className="text-2xl font-display">Almond D. Nelsi</h3>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-accent/20 hover:bg-white hover:text-primary transition-all"
            >
              <Plus size={20} />
              Let's talk
            </motion.button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
