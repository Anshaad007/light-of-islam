"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, Globe, Book } from "lucide-react";

const stats = [
  { label: "Daily Users", value: "10K+", icon: Users },
  { label: "Quran Chapters", value: "114", icon: Book },
  { label: "Countries", value: "50+", icon: Globe },
  { label: "Community", value: "100%", icon: Heart },
];

export function SocialProof() {
  return (
    <section className="py-12 bg-accent/5 border-y border-border/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-2"
            >
              <div className="bg-background p-3 rounded-2xl shadow-sm border border-border/50 text-accent mb-1">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm font-medium text-foreground/40 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
