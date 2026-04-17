import React from 'react';
import { motion } from 'framer-motion';

/**
 * ResourceCenter Component
 * Implements:
 * - SEO-driven content structure
 * - Interactive "Care Checklist"
 * - Modern Accordion FAQ
 */

export default function ResourceCenter() {
  const faqs = [
    { q: "How do we handle emergency situations?", a: "We provide a seamless bridge between home and clinical care, ensuring that in an emergency, your loved one is not just 'handled', but supported by a team that knows their history." },
    { q: "What is the difference between pediatric and senior care?", a: "While the clinical tools differ, the core is the same: specialized nursing that respects the unique vulnerability of the patient, whether they are at the beginning or the sunset of their life." },
    { q: "How do we determine the care plan?", a: "We start with a 'Heart-to-Heart' meeting. We don't just look at medical charts; we look at the person's life, preferences, and the family's needs." },
  ];

  return (
    <<divdiv className="bg-gs-warm-bg min-h-screen font-sans p-6">
      <<divdiv className="max-w-4xl mx-auto">
        <<motionmotion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <<hh1 className="font-serif text-4xl md:text-5xl text-gs-trust-blue mb-4">Care Resource Center</h1>
          <<pp className="text-gs-slate">Guiding families through the complexities of home healthcare.</p>
        </motion.div>

        {/* Interactive Checklist */}
        <<divdiv className="bg-white border border-gs-light-teal/30 rounded-3xl p-8 mb-16 shadow-sm">
          <<hh2 className="font-serif text-2xl text-gs-trust-blue mb-6">Is Gentle Springs the Right Fit?</h2>
          <<divdiv className="space-y-4">
            {["Prioritize dignity as much as medical needs", "Consistent, familiar caregiving faces", "Licensed, insured, and family-operated", "Flexible plans that evolve with the patient"].map((item, i) => (
              <<divdiv key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gs-warm-bg transition-colors cursor-pointer group">
                <<divdiv className="w-6 h-6 rounded-full border-2 border-gs-teal flex items-center justify-center group-hover:bg-gs-teal transition-all">
                  <<divdiv className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100" />
                </div>
                <<spanspan className="text-gs-charcoal">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <<divdiv className="space-y-4">
          {faqs.map((faq, i) => (
            <<detailsdetails key={i} className="group bg-white border border-gs-light-teal/30 rounded-2xl overflow-hidden transition-all">
              <<summarysummary className="flex justify-between items-center p-6 cursor-pointer font-medium text-gs-trust-blue text-lg">
                {faq.q}
                <<spanspan className="text-gs-teal group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <<divdiv className="p-6 pt-0 text-gs-charcoal leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
