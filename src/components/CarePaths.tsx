import React from 'react';
import { motion } from 'framer-motion';

/**
 * CarePaths Component
 * Implements:
 * - Asymmetrical layout (60/40 split)
 * - Organic-shaped containers
 * - Scroll-reveal staggered animations
 * - Glassmorphic hover effects
 */

const CarePathCard = ({ type, title, text, cta, color }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: type === 'senior' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className={`relative p-8 md:p-12 rounded-[40px] shadow-sm transition-all duration-500 cursor-pointer group
        ${type === 'senior' 
          ? 'bg-white border-2 border-gs-light-teal/30 rounded-br-[100px]' 
          : 'bg-gs-light-teal/10 border-2 border-gs-teal/20 rounded-bl-[100px]'
        }`}
    >
      {/* Glassmorphic Hover Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm bg-white/30 rounded-[40px] rounded-br-[100px] rounded-bl-[100px] z-10" />

      <div className="relative z-20">
        <h3 className={`font-serif text-3xl md:text-4xl text-gs-trust-blue mb-6 ${type === 'senior' ? '' : 'text-right'}`}>
          {title}
        </h3>
        
        <p className={`text-gs-charcoal text-lg leading-relaxed mb-8 ${type === 'senior' ? '' : 'text-right'}`}>
          {text}
        </p>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          className={`px-8 py-3 rounded-full font-medium transition-all duration-300 
            ${type === 'senior' 
              ? 'bg-gs-teal text-white hover:bg-gs-trust-blue' 
              : 'bg-gs-trust-blue text-white hover:bg-gs-teal'
            } ${type === 'senior' ? '' : 'block ml-auto'}`}
        >
          {cta}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default function CarePaths() {
  return (
    <section className="relative py-24 px-6 bg-gs-warm-bg overflow-hidden">
      {/* Organic Divider - The "Wave" */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-18,196.25-33.69,278.67-22.12,82.34,11.55,155.07,48.12,228,131.13,73,83,102.5,181.36,102.5,181.36l-102.5,0h-177.5l-102.5,0h-177.5l-102.5,0z" 
                fill="#FDFBF7" fillOpacity="1" stroke="none" />
        </svg>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl text-gs-trust-blue mb-4"
          >
            Who are we helping today?
          </motion.h2>
          <div className="w-24 h-1 bg-gs-teal mx-auto rounded-full" />
        </div>

        {/* Asymmetrical Layout Split */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Senior Care path (60% width) */}
          <div className="w-full md:w-3/5">
            <CarePathCard 
              type="senior"
              title="Honoring the Wisdom of Age"
              text="Growing older shouldn't mean letting go of independence. We provide more than just medical monitoring; we provide companionship, dignity, and the peace of mind that comes from knowing your parents are seen, heard, and cherished."
              cta="Explore Senior Care"
            />
          </div>

          {/* Pediatric Care path (40% width) */}
          <div className="w-full md:w-2/5 md-mt-12">
            <CarePathCard 
              type="pediatric"
              title="Supporting Our Bravest Little Hearts"
              text="Specialized pediatric care requires more than technical skill—it requires a deep, intuitive understanding of a child's world. Expert clinical support provided in the place they feel safest."
              cta="Explore Pediatric Care"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
