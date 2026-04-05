import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Nicolas K. Ellington',
    role: 'IT Specialist',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    text: '"As we continued to use their tool and found more use cases, our feature requests quickly found their way into their backlog."',
    subtitle: 'Great design solutions',
  },
  {
    name: 'Julian T. Beaumont',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=200&auto=format&fit=crop',
    text: '"The team at Floka transformed our digital presence. Their attention to detail and strategic thinking is unmatched in the industry."',
    subtitle: 'Exceptional results',
  },
  {
    name: 'Felipe D. Hawthorne',
    role: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    text: '"Working with Floka was a breeze. They understood our vision perfectly and delivered a product that exceeded our expectations."',
    subtitle: 'Highly recommended',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-primary overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className="text-accent font-mono uppercase tracking-widest text-sm">// user feedbacks</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold max-w-4xl">
            Accelerating growth, and <span className="text-gradient">unlocking new potential.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="bg-white/5 border border-white/10 p-10 rounded-[40px] space-y-8 hover:bg-white/10 transition-colors group"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <h4 className="text-xl font-display font-bold italic">“ {item.subtitle} ”</h4>
                <p className="text-gray-400 leading-relaxed italic">
                  {item.text}
                </p>
              </div>
              
              <div className="pt-8 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-800">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h6 className="font-bold text-lg">{item.name}</h6>
                  <p className="text-sm font-mono text-gray-500 uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
