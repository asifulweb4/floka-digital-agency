import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Years of experience', value: '25', suffix: '+' },
  { label: 'Successful projects', value: '2', suffix: 'k+' },
  { label: 'Happy users review', value: '1200', suffix: '+' },
  { label: 'Worldwide base', value: '5', suffix: '+' },
];

export default function Stats() {
  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  ];

  return (
    <section className="py-24 bg-primary">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-4">
              {avatars.map((url, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="w-16 h-16 rounded-full border-4 border-primary overflow-hidden"
                >
                  <img src={url} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
            <div className="space-y-1">
              <h4 className="text-2xl font-display font-bold">1200+</h4>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest text-nowrap">Happy users review</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-baseline gap-1">
                <h3 className="text-5xl md:text-6xl font-display font-bold">{stat.value}</h3>
                <span className="text-2xl text-accent font-bold">{stat.suffix}</span>
              </div>
              <p className="text-sm font-mono text-gray-500 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
