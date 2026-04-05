import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}

export default function Marquee({ text, direction = 'left', className }: MarqueeProps) {
  const variants = {
    animate: {
      x: direction === 'left' ? [0, -1000] : [-1000, 0],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  return (
    <div className={`overflow-hidden whitespace-nowrap py-12 border-y border-white/5 ${className}`}>
      <motion.div
        className="inline-block"
        variants={variants}
        animate="animate"
      >
        <span className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mx-4">
          {text} <span className="text-accent mx-8">★</span>
          {text} <span className="text-accent mx-8">★</span>
          {text} <span className="text-accent mx-8">★</span>
          {text} <span className="text-accent mx-8">★</span>
        </span>
      </motion.div>
      <motion.div
        className="inline-block"
        variants={variants}
        animate="animate"
      >
        <span className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mx-4">
          {text} <span className="text-accent mx-8">★</span>
          {text} <span className="text-accent mx-8">★</span>
          {text} <span className="text-accent mx-8">★</span>
          {text} <span className="text-accent mx-8">★</span>
        </span>
      </motion.div>
    </div>
  );
}
