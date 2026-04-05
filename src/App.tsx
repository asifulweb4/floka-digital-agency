/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import CircleText from './components/CircleText';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Expertise from './components/Expertise';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div className="min-h-screen bg-primary">
      <Header />
      
      <main>
        <Hero />
        
        {/* Intro Section with Circle Text */}
        <section className="py-24 bg-primary overflow-hidden">
          <div className="container max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="relative">
                <CircleText 
                  text="WANT IT TO SOUND PLAYFUL LUXURIOUS OR MORE " 
                  size={180} 
                  className="bg-white/5 rounded-full p-4"
                />
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1"
              >
                <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-6">
                  // our approach
                </p>
                <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight">
                  Our approach is straightforward — prioritizing <span className="text-gradient">functionality, speed, and clarity.</span>
                </h2>
              </motion.div>
            </div>
          </div>
        </section>

        <Stats />
        
        <Marquee text="See how our team combines creativity, technology, and strategy" direction="left" className="bg-white/[0.02]" />
        
        <Portfolio />
        
        <Expertise />
        
        <Marquee text="Accelerating growth and unlocking new potential" direction="right" className="bg-white/[0.02]" />
        
        <Testimonials />
        
        <Contact />
      </main>
      
      <Footer />

      {/* Background Blurs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-accent/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-secondary/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}

