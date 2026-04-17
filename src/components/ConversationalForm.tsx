import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ConversationalForm Component
 * Implements:
 * - Multi-step state machine
 * - "Deep Frost" Glassmorphic container
 * - Slide-and-fade transitions
 * - FastAPI-ready payload structure
 */

const FORM_STEPS = [
  {
    id: 'care_type',
    question: "Welcome. We're here to help your family find the right support. To get started, who are we looking after today?",
    type: 'choice',
    options: ['An Older Adult', 'A Child/Pediatric Need', 'Other / Not Sure'],
  },
  {
    id: 'primary_need',
    question: "Thank you. In a few words, what is the most important thing we should know about the care they need?",
    type: 'text',
    placeholder: "e.g., 'My father needs help with mobility' or 'My son requires respiratory support'...",
  },
  {
    id: 'contact',
    question: "We'd love to have a real conversation with you to see how we can best help. Where is the best place to reach you?",
    type: 'contact',
    fields: [
      { id: 'name', label: 'Full Name', placeholder: 'Jane Doe' },
      { id: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000' },
      { id: 'email', label: 'Email (Optional)', placeholder: 'jane@example.com' },
    ]
  },
  {
    id: 'preferred_time',
    question: "Everything looks great. We'll review this and reach out personally. Is there a specific time of day that works best for a call?",
    type: 'choice',
    options: ['Morning', 'Afternoon', 'Evening'],
  }
];

export default function ConversationalForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleChoice = (value) => {
    setFormData({ ...formData, [FORM_STEPS[currentStep].id]: value });
    setCurrentStep((prev) => prev + 1);
  };

  const handleTextChange = (id, value) => {
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // API Endpoint: /api/v1/leads/capture (FastAPI)
    try {
      console.log("Submitting to FastAPI:", formData);
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API lag
      setIsComplete(true);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isComplete) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="backdrop-blur-deep bg-white/70 border border-white/50 rounded-3xl p-12 text-center shadow-xl max-w-md mx-auto"
      >
        <div className="text-6xl mb-6">❤️</div>
        <h3 className="font-serif text-3xl text-gs-trust-blue mb-4">Thank You.</h3>
        <p className="text-gs-charcoal leading-relaxed">
          Your request has been received with care. One of our specialists will reach out to you soon.
        </p>
      </motion.div>
    );
  }

  const step = FORM_STEPS[currentStep];
  const progress = ((currentStep + 1) / FORM_STEPS.length) * 100;

  return (
    <div className="relative w-full max-w-xl mx-auto px-6">
      {/* Progress Bar */}
      <div className="absolute top-[-40px] left-0 w-full h-1 bg-gs-light-teal/30 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-gs-teal" 
          initial={{ width: 0 }} 
          animate={{ width: `${progress}%` }} 
          transition={{ duration: 0.5 }} 
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="backdrop-blur-deep bg-white/70 border border-white/50 rounded-3xl p-8 md:p-12 shadow-xl"
        >
          <h2 className="font-serif text-2xl md:text-3xl text-gs-trust-blue mb-8 leading-tight text-center">
            {step.question}
          </h2>

          {step.type === 'choice' && (
            <div className="flex flex-col gap-4">
              {step.options.map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleChoice(option)}
                  className="w-full text-left px-6 py-4 rounded-2xl border border-gs-teal/20 hover:bg-gs-teal/10 hover:border-gs-teal transition-all duration-300 text-gs-charcoal font-medium"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          )}

          {step.type === 'text' && (
            <div className="flex flex-col gap-6">
              <textarea
                className="w-full p-6 rounded-2xl border border-gs-teal/20 focus:border-gs-teal focus:ring-2 focus:ring-gs-teal/20 outline-none transition-all h-40 text-gs-charcoal"
                placeholder={step.placeholder}
                value={formData[step.id] || ''}
                onChange={(e) => handleTextChange(step.id, e.target.value)}
              />
              <button 
                onClick={() => setCurrentStep(prev => prev + 1)}
                disabled={!formData[step.id]}
                className="bg-gs-teal text-white px-8 py-4 rounded-full font-medium disabled:opacity-50 transition-all hover:bg-gs-trust-blue shadow-lg"
              >
                Continue
              </button>
            </div>
          )}

          {step.type === 'contact' && (
            <div className="flex flex-col gap-6">
              {step.fields.map((field) => (
                <div key={field.id} className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gs-slate ml-1">{field.label}</label>
                  <input
                    type="text"
                    className="w-full p-4 rounded-xl border border-gs-teal/20 focus:border-gs-teal outline-none transition-all text-gs-charcoal"
                    placeholder={field.placeholder}
                    value={formData[field.id] || ''}
                    onChange={(e) => handleTextChange(field.id, e.target.value)}
                  />
                </div>
              ))}
              <button 
                onClick={() => setCurrentStep(prev => prev + 1)}
                disabled={!formData.name || !formData.phone}
                className="bg-gs-teal text-white px-8 py-4 rounded-full font-medium disabled:opacity-50 transition-all hover:bg-gs-trust-blue shadow-lg"
              >
                Almost there...
              </button>
            </div>
          )}

          {/* Final Step Special Handling */}
          {currentStep === FORM_STEPS.length - 1 && step.type === 'choice' && (
             <div className="flex flex-col gap-4">
               {step.options.map((option) => (
                 <motion.button
                   key={option}
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                   onClick={() => {
                     handleChoice(option);
                     handleSubmit();
                   }}
                   className="w-full text-left px-6 py-4 rounded-2xl border border-gs-teal/20 hover:bg-gs-teal/10 hover:border-gs-teal transition-all duration-300 text-gs-charcoal font-medium"
                 >
                   {option}
                 </motion.button>
               ))}
               {isSubmitting && (
                 <div className="text-center text-gs-teal font-medium animate-pulse pt-4">
                   Sending your request...
                 </div>
               )}
             </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
