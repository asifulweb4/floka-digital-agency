import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Aldan Branding',
    category: 'Branding / UX',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1200&auto=format&fit=crop',
    size: 'large',
  },
  {
    title: 'Web3 Crypto',
    category: 'Product / Website',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Low-Code Dev',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    size: 'full',
  },
  {
    title: 'SEO Strategy',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=1200&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Web Platform',
    category: 'UX / UI',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop',
    size: 'large',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-primary">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <span className="text-accent font-mono uppercase tracking-widest text-sm">// portfolio</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-none">
              Strategy to build <br />
              <span className="text-gradient">powerful digital solutions.</span>
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-primary transition-all"
          >
            More works
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={project.size === 'full' ? 'md:col-span-2' : ''}
            >
              <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="space-y-1">
                    <p className="text-sm font-mono text-accent uppercase tracking-widest">{project.category}</p>
                    <h3 className="text-3xl font-display font-bold">{project.title}</h3>
                  </div>
                  
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all duration-500 -rotate-45 group-hover:rotate-0">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
