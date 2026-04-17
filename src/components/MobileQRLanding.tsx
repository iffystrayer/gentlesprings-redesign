import React from 'react';
import { motion } from 'framer-motion';

/**
 * MobileQRLanding Component
 * Optimized for:
 * - Instant load from QR scan
 * - Thumb-friendly interactions
 * - Zero-friction path to calling
 */

export default function MobileQRLanding() {
  return (
    <<divdiv className="min-h-screen w-full bg-gs-warm-bg font-sans flex flex-col items-center justify-center p-6 text-center">
      {/* Soft Ambient Glow */}
      <<divdiv className="absolute top-0 w-full h-64 bg-gs-light-teal/20 blur-3xl rounded-full -translate-y-1/2" />

      <<motionmotion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Minimalist Logo Area */}
        <<divdiv className="mb-8 flex justify-center">
          <<divdiv className="w-20 h-20 bg-gs-teal rounded-full flex items-center justify-center text-white text-3xl shadow-lg">
            GS
          </div>
        </div>

        <<hh1 className="font-serif text-3xl text-gs-trust-blue mb-4">
          Welcome to <<brbr/> Gentle Springs
        </h1>
        
        <<pp className="text-gs-slate mb-12 text-lg leading-relaxed">
          Care that feels like home. <<brbr/> We're ready to support your family.
        </p>

        {/* High-Priority Mobile Actions */}
        <<divdiv className="space-y-4">
          {/* Direct Call - The Primary Goal */}
          <<motionmotion.a 
            href="tel:+1404964599"
            whileTap={{ scale: 0.95 }}
            className="block w-full bg-gs-teal text-white text-xl font-medium py-6 rounded-3xl shadow-xl flex items-center justify-center gap-3 transition-all"
          >
            <span>📞</span> Call Now
          </motion.a>

          {/* Conversational Entry */}
          <<motionmotion.button 
            whileTap={{ scale: 0.95 }}
            className="block w-full bg-white text-gs-trust-blue border-2 border-gs-teal/20 py-6 rounded-3xl font-medium shadow-md flex items-center justify-center gap-3"
          >
            <span>💬</span> Quick Inquiry
          </motion.button>
        </div>

        <<divdiv className="mt-16 opacity-50 text-xs text-gs-slate italic">
          © 2026 Gentle Springs Healthcare
        </div>
      </motion.div>
    </div>
  );
}
