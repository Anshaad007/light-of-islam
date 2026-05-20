"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Essential tools for every Muslim.",
    features: ["Full Quran Access", "Prayer Times", "Daily Duas", "Community Forum"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Supporter",
    price: "$9",
    description: "Support our mission and get extra perks.",
    features: [
      "Everything in Free",
      "Advanced AI Tafsir",
      "Offline Access",
      "Priority Support",
      "No Advertisements",
    ],
    cta: "Become a Supporter",
    popular: true,
  },
  {
    name: "Benefactor",
    price: "$29",
    description: "Help us reach millions more.",
    features: [
      "Everything in Supporter",
      "Family Accounts (up to 5)",
      "Exclusive Monthly Webinars",
      "Sponsor a Student",
    ],
    cta: "Join as Benefactor",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-accent/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-primary mb-6"
          >
            Choose Your <span className="text-accent italic">Support Level</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground/60"
          >
            Help us maintain and grow our platform. All proceeds go towards spreading Islamic knowledge.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative flex flex-col p-8 rounded-[2rem] border transition-all duration-500",
                plan.popular
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_20px_50px_rgba(30,58,138,0.3)] scale-105 z-10"
                  : "bg-card border-border/50 text-foreground hover:border-accent/30 hover:shadow-xl"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-gold-foreground px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl border-2 border-white/20">
                  Most Impactful
                </div>
              )}
              
              <div className="mb-8">
                <h3 className={cn("text-2xl font-bold mb-2 tracking-tight", plan.popular ? "text-white" : "text-primary")}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                  <span className={cn("text-sm font-medium", plan.popular ? "text-primary-foreground/70" : "text-foreground/40")}>
                    /month
                  </span>
                </div>
                <p className={cn("mt-4 text-sm leading-relaxed", plan.popular ? "text-primary-foreground/80" : "text-foreground/60")}>
                  {plan.description}
                </p>
              </div>

              <div className="flex-1 flex flex-col gap-4 mb-10">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 group/item">
                    <div className={cn(
                      "mt-1 p-1 rounded-full transition-transform group-hover/item:scale-110", 
                      plan.popular ? "bg-white/20" : "bg-accent/10"
                    )}>
                      <Check className={cn("w-3 h-3", plan.popular ? "text-white" : "text-accent")} />
                    </div>
                    <span className="text-sm font-medium leading-none">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={cn(
                  "w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98] shadow-lg",
                  plan.popular
                    ? "bg-white text-primary hover:bg-gold hover:text-gold-foreground shadow-white/10"
                    : "bg-primary text-primary-foreground hover:bg-accent shadow-primary/20"
                )}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        
        <div className="mt-16 text-center">
          <p className="text-sm text-foreground/40 flex items-center justify-center gap-2 italic">
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            Jazakallah Khair for supporting the path of knowledge.
          </p>
        </div>
      </div>
    </section>
  );
}
