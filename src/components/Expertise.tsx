import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const expertise = [
  {
    title: 'User Interface & Experience Design',
    description: 'From brand strategy to immersive digital experiences, we offer end-to-end creative solutions that make brands unforgettable.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Web Development',
    description: 'We build high-performance, scalable web applications using the latest technologies and best practices.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Search Engine Optimization',
    description: 'Our data-driven SEO strategies help your brand reach the right audience and achieve sustainable growth.',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Low-Code Development',
    description: 'Accelerate your time-to-market with our expert low-code development services without compromising on quality.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop',
  },
];

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-primary border-t border-white/5">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-accent font-mono uppercase tracking-widest text-sm">// expertise</span>
              <h2 className="text-5xl md:text-7xl font-display font-bold leading-none">
                Company <br />
                <span className="text-gradient">expertise.</span>
              </h2>
            </div>
            
            <div className="space-y-4">
              {expertise.map((item, i) => (
                <div key={i} className="border-b border-white/10">
                  <button
                    onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                    className="w-full py-8 flex items-center justify-between text-left group"
                  >
                    <h3 className={`text-2xl md:text-3xl font-display transition-colors ${activeIndex === i ? 'text-accent' : 'text-white group-hover:text-accent'}`}>
                      {item.title}
                    </h3>
                    <div className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all ${activeIndex === i ? 'bg-accent border-accent rotate-90' : ''}`}>
                      {activeIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {activeIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 grid md:grid-cols-2 gap-8 items-center">
                          <p className="text-gray-400 leading-relaxed">
                            {item.description}
                          </p>
                          <div className="rounded-2xl overflow-hidden aspect-video bg-gray-900">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center relative">
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 2, 0]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative z-10 w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" 
                alt="Expertise" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            {/* Decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 blur-[120px] rounded-full -z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
