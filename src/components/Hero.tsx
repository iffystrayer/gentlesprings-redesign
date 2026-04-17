import React from 'react';
import { motion } from 'framer-motion';

/**
 * HeroSection Component
 * Implements the "Design-First" approach:
 * - Warm Background
 * - Asymmetrical elements
 * - Deep Frost Glassmorphism CTA
 * - Breathable motions
 */

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full bg-gs-warm-bg overflow-hidden font-sans">
      {/* Organic Background Shape - Softly pulsing teal gradient */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-gs-light-teal opacity-20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-gs-accent-gold opacity-30 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 h-full flex flex-col justify-center items-center text-center relative z-10 pt-20">
        
        {/* Main Heading: Serif, Emotional, Staggered Fade-in */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl text-gs-trust-blue mb-6 max-w-4xl leading-tight"
        >
          Because every stage of life <br/> 
          <span className="italic text-gs-teal">deserves a gentle touch.</span>
        </motion.h1>

        {/* Sub-heading: Clean Sans-Serif */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-gs-charcoal text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
        >
          Professional medical care provided with a family's heart. Whether it's preserving 
          the dignity of your parents or supporting the bravery of your child, we bring 
          specialized, compassionate care directly to the place they feel safest: home.
        </motion.p>

        {/* THE GLASSMORPHIC CTA CARD */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
          className="relative group"
        >
          {/* The "Deep Frost" Effect */}
          <div className="backdrop-blur-deep bg-white/70 border border-white/50 rounded-3xl px-8 py-10 shadow-xl text-center max-w-md">
            <h3 className="font-serif text-2xl text-gs-trust-blue mb-4">Need a helping hand?</h3>
            <p className="text-gs-slate mb-8 text-sm">Let's have a conversation about your family's needs.</p>
            
            <button className="bg-gs-teal hover:bg-gs-trust-blue text-white font-medium px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-teal-500/30">
              Start a Conversation
            </button>
          </div>
          
          {/* Background Decoration: Soft light glow behind the card */}
          <div className="absolute -inset-4 bg-gs-light-teal/30 blur-2xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
      </div>
    </section>
  );
}
