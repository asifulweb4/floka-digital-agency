import React from 'react';
import { motion } from 'framer-motion';

interface CircleTextProps {
  text: string;
  size?: number;
  className?: string;
}

export default function CircleText({ text, size = 150, className }: CircleTextProps) {
  const characters = text.split('');
  const radius = size / 2;

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        className="absolute inset-0"
      >
        {characters.map((char, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-0 font-mono text-[10px] uppercase font-bold text-white origin-bottom"
            style={{
              height: radius,
              transform: `translateX(-50%) rotate(${i * (360 / characters.length)}deg)`,
            }}
          >
            {char}
          </span>
        ))}
      </motion.div>
      <div className="z-10 text-accent">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}
