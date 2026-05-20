"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Is the Quran available in different languages?",
    answer: "Yes, we offer translations in over 40 languages including English, Urdu, French, and Spanish, along with multiple Tafsirs.",
  },
  {
    question: "How accurate are the prayer times?",
    answer: "Our prayer times are highly accurate and can be synced with your specific location using GPS or manual entry. We support various calculation methods (MWL, ISNA, etc.).",
  },
  {
    question: "Is the AI Tafsir search available on mobile?",
    answer: "Absolutely! The AI voice search is fully optimized for both desktop and mobile browsers, ensuring you can find answers anywhere.",
  },
  {
    question: "How can I contribute to the platform?",
    answer: "You can contribute by becoming a monthly supporter, sharing our content, or providing feedback to help us improve.",
  },
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-6"
            >
              Frequently Asked <span className="text-accent italic">Questions</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-foreground/60 mb-8"
            >
              Everything you need to know about Light of Islam and how it can help your faith journey.
            </motion.p>
            <div className="p-6 bg-accent/10 rounded-2xl border border-accent/20">
              <p className="text-sm font-semibold text-primary mb-2">Still have questions?</p>
              <p className="text-sm text-foreground/60 mb-4">Can't find the answer you're looking for? Please chat with our friendly team.</p>
              <button className="text-sm font-bold text-accent hover:underline">Contact Support</button>
            </div>
          </div>
          
          <div className="lg:w-2/3 flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "border rounded-2xl transition-all duration-300 overflow-hidden",
                  activeIndex === index ? "border-accent bg-accent/5" : "border-border/50 hover:border-accent/30"
                )}
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-bold text-primary">{faq.question}</span>
                  <div className={cn(
                    "p-1 rounded-full transition-transform duration-300",
                    activeIndex === index ? "bg-accent text-white rotate-180" : "bg-accent/10 text-accent"
                  )}>
                    {activeIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-foreground/60 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
