import React from 'react';
import { motion } from 'framer-motion';

/**
 * AboutPage Component
 * Implements:
 * - Story-driven asymmetrical layout
 * - Serif typography for narratives
 * - Warm-background textures
 * - Team "Spotlight" cards
 */

export default function AboutPage() {
  return (
    <<divdiv className="bg-gs-warm-bg min-h-screen font-sans overflow-hidden">
      {/* 1. Narrative Header */}
      <<sectionsection className="relative py-24 px-6 max-w-6xl mx-auto">
        <<divdiv className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <<motionmotion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <<hh1 className="font-serif text-5xl md:text-6xl text-gs-trust-blue mb-8 leading-tight">
              More than a service. <<brbr/> 
              <<spanspan className="italic text-gs-teal">A promise.</span>
            </h1>
            <<divdiv className="space-y-6 text-gs-charcoal text-lg leading-relaxed">
              <<pp>
                Gentle Springs didn't start in a boardroom; it started in a living room. We believe that the most profound healing doesn't happen in the sterile halls of a clinic, but in the places where we are most loved.
              </p>
              <<pp>
                For too long, home health care has felt like a series of checklists and clinical rotations. We saw a gap—a need for care that doesn't just monitor vitals, but honors the person.
              </p>
            </div>
          </motion.div>

          <<motionmotion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Organic Image Frame */}
            <<divdiv className="aspect-[4/5] bg-gs-light-teal/30 rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl border-4 border-white">
              <<divdiv className="w-full h-full flex items-center justify-center text-gs-slate italic">
                [Authentic Image: Caregiver and Client Interaction]
              </div>
            </div>
            {/* Floating Trust Badge */}
            <<divdiv className="absolute -bottom-8 -left-8 backdrop-blur-deep bg-white/80 border border-white/50 p-6 rounded-2xl shadow-lg max-w-xs">
              <<pp className="font-serif text-gs-trust-blue font-bold mb-2">Family Owned & Operated</p>
              <<pp className="text-sm text-gs-slate">Fully licensed and insured, providing a personal touch that corporate agencies can't match.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Heart-First Philosophy Section */}
      <<sectionsection className="py-24 bg-gs-trust-blue text-white relative overflow-hidden">
        <<divdiv className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <<divdiv className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-gs-teal rounded-full blur-3xl" />
        </div>
        
        <<divdiv className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
          <<motionmotion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl mb-12 leading-tight"
          >
            Our "Heart-First" Philosophy
          </motion.h2>
          
          <<divdiv className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <<divdiv className="space-y-4">
              <<divdiv className="w-12 h-12 bg-gs-teal rounded-full flex items-center justify-center mb-4">
                <<spanspan className="text-2xl">❤️</span>
              </div>
              <<hh3 className="text-2xl font-medium mb-2">Empathy as a Requirement</h3>
              <<pp className="text-white/80 leading-relaxed">
                Medical expertise is our baseline, but empathy is our requirement. We don't just hire for certifications; we hire for the ability to listen to a story and hold a hand.
              </p>
            </div>
            <<divdiv className="space-y-4">
              <<divdiv className="w-12 h-12 bg-gs-teal rounded-full flex items-center justify-center mb-4">
                <<spanspan className="text-2xl">🏠</span>
              </div>
              <<hh3 className="text-2xl font-medium mb-2">The Sanctity of Home</h3>
              <<pp className="text-white/80 leading-relaxed">
                We believe that healing happens fastest where there is love. Our care plans are designed to fit the unique rhythm and comfort of your specific home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Team Spotlight Area */}
      <<sectionsection className="py-24 px-6 max-w-6xl mx-auto">
        <<divdiv className="text-center mb-16">
          <<hh2 className="font-serif text-4xl text-gs-trust-blue mb-4">The Hands and Hearts of Gentle Springs</h2>
          <<pp className="text-gs-slate">Meet the people who make the difference every day.</p>
        </div>

        <<divdiv className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <<motionmotion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white border border-gs-light-teal/30 p-6 rounded-3xl shadow-sm"
            >
              <<divdiv className="w-32 h-32 bg-gs-warm-bg rounded-full mx-auto mb-6 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <<divdiv className="w-full h-full flex items-center justify-center text-gs-slate italic text-xs">Photo</div>
              </div>
              <<hh4 className="text-center font-serif text-xl text-gs-trust-blue mb-1">Caregiver Name</h4>
              <<pp className="text-center text-gs-teal text-sm font-medium mb-4">Specialist Caregiver</p>
              <<divdiv className="bg-gs-warm-bg p-4 rounded-2xl italic text-gs-charcoal text-sm text-center">
                "I love seeing a client's face light up when they realize they can do something they thought was lost."
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
