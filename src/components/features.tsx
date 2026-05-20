"use client";
import React from 'react';
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Sparkles,
  Clock,
  Heart,
  Zap,
  Compass,
  Library,
  Flower,
  ArrowRight,
  Smile,
  GraduationCap
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { PrayerCard } from "@/components/prayer-card";

interface FeatureCard {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  icon: any;
  gradientColors?: string[];
  href: string;
}

const FEATURE_DATA: FeatureCard[] = [
  {
    id: "quran",
    title: "The Noble Quran",
    category: "Scripture",
    description: "Experience the Divine word with multi-translation support and beautiful recitations.",
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/30", "to-indigo-600/20"],
    href: "/quran",
  },
  {
    id: "ai-tafsir",
    title: "AI Tafsir Search",
    category: "AI Guide",
    description: "Explore the depths of verses using your voice and advanced AI scholarship search.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/30", "to-indigo-400/10"],
    href: "/ai-tafsir",
  },
  {
    id: "prayer-times",
    title: "Live Prayer Times",
    category: "Observance",
    description: "Get precise schedules and countdowns based on your exact geolocation.",
    icon: Clock,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/30", "to-indigo-500/20"],
    href: "/prayer-times",
  },
  {
    id: "dua",
    title: "Daily Duas",
    category: "Supplication",
    description: "A weapon for the believer. Access a library of authentic supplications for every moment.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/40", "to-indigo-400/10"],
    href: "/dua",
  },
  {
    id: "tasbeeh",
    title: "Tasbeeh Counter",
    category: "Dhikr",
    description: "Engage in mindfulness with a satisfying digital counter and personal goals.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1584551270941-62427a732c67?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/30", "to-indigo-900/20"],
    href: "/tasbeeh",
  },
  {
    id: "qibla",
    title: "Qibla Finder",
    category: "Navigation",
    description: "Align your heart. High-precision compass to find the Kaaba from anywhere.",
    icon: Compass,
    image: "https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/40", "to-indigo-500/10"],
    href: "/qibla",
  },
  {
    id: "kids-corner",
    title: "Kids' Corner",
    category: "Little Believer",
    description: "Fun stories, games, and learning modules designed especially for young minds.",
    icon: Smile,
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-orange-400/30", "to-yellow-400/20"],
    href: "/kids",
  },
  {
    id: "ilm",
    title: "Ilm Hub",
    category: "Knowledge",
    description: "Your journey of learning. Authentic Islamic resources and structured modules.",
    icon: Library,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/30", "to-indigo-400/20"],
    href: "/ilm",
  },
  {
    id: "sisters",
    title: "Sisters' Corner",
    category: "Community",
    description: "A sacred sanctuary for growth, connection, and empowerment for Muslimahs.",
    icon: Flower,
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-rose-400/30", "to-emerald-400/10"],
    href: "/sisters",
  }
];

const AI_FEATURES: FeatureCard[] = [
  {
    id: "ai-tafsir",
    title: "AI Tafsir Assistant",
    category: "Scholarly AI",
    description: "Deep dive into the meanings and context of any verse with our advanced scholarship AI.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-primary/30", "to-indigo-400/10"],
    href: "/ai/tafsir",
  },
  {
    id: "quran-matcher",
    title: "Quranic Wisdom Matcher",
    category: "Guidance AI",
    description: "Connect your personal projects and life situations to relevant Quranic wisdom and guidance.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-blue-500/20", "to-emerald-500/10"],
    href: "/ai/matcher",
  },
  {
    id: "sunnah-bot",
    title: "Sunnah Guidance Bot",
    category: "Prophetic AI",
    description: "Receive instant, authentic guidance from the Sunnah for your daily questions and challenges.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    gradientColors: ["from-amber-400/20", "to-orange-500/10"],
    href: "/ai/sunnah",
  }
];

const CORE_FEATURES = FEATURE_DATA.filter(f => !["ilm", "sisters", "kids-corner", "ai-tafsir"].includes(f.id));
const COMMUNITY_FEATURES = FEATURE_DATA.filter(f => ["ilm", "sisters", "kids-corner"].includes(f.id));

export function Features() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="features" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        {/* AI Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 shadow-xl"
            >
              <Zap className="w-3 h-3 text-primary animate-pulse" /> The Intelligence Tier
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-800">
              AI Powered <span className="text-primary italic">Guidance</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {AI_FEATURES.map((card, index) => (
              <Link href={card.href} key={card.id}>
                <motion.article
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-slate-900 rounded-[3rem] p-8 overflow-hidden transition-all duration-500 border border-white/5 hover:border-primary/50 hover:shadow-[0_0_50px_rgba(16,185,129,0.15)]"
                >
                  {/* Tech Background */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors" />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                      <card.icon className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 mb-3 block">{card.category}</span>
                    <h3 className="text-2xl font-black text-white mb-4">{card.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                      {card.description}
                    </p>
                    <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                      Launch AI Assistant <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>

        {/* Community & Learning Section */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest mb-4"
              >
                <Sparkles className="w-3 h-3" /> Community & Wisdom
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-black tracking-tighter text-slate-800"
              >
                Dedicated Spaces for <span className="text-primary italic">Growth</span>
              </motion.h2>
            </div>
            <p className="text-slate-500 max-w-sm text-sm">
              Tailored environments designed to empower every member of our global community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMMUNITY_FEATURES.map((card, index) => (
              <Link href={card.href} key={card.id}>
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                    {card.gradientColors && <div className={cn("absolute inset-0 bg-gradient-to-t opacity-40", card.gradientColors[0], card.gradientColors[1])} />}
                    <div className="absolute top-6 left-6">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-lg">
                        <card.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-3 block">{card.category}</span>
                    <h3 className="text-2xl font-black text-slate-800 mb-3">{card.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6">{card.description}</p>
                    <div className="flex items-center gap-2 text-primary font-bold text-sm">
                      Enter Sanctuary <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>

        {/* Core Tools Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black tracking-tighter text-primary mb-6"
            >
              The Spiritual <span className="text-accent italic font-amiri">Toolkit</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-foreground/60"
            >
              High-precision tools curated for your daily connection with Allah.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_FEATURES.map((card, index) => (
              <React.Fragment key={card.id}>
                {card.id === "prayer-times" ? (
                  <PrayerCard />
                ) : (
                  <Link href={card.href}>
                    <motion.article
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative h-full bg-card border border-border/50 rounded-[2rem] overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/20"
                    >
                      {/* Image Section */}
                      <div className="relative h-48 overflow-hidden bg-muted">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover transform-gpu group-hover:scale-110 transition-transform duration-1000 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                        {card.gradientColors && (
                          <div className={cn("absolute inset-0 bg-gradient-to-t opacity-40", card.gradientColors[0], card.gradientColors[1])} />
                        )}

                        {/* Floating Icon */}
                        <div className="absolute top-4 left-4">
                          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-lg">
                            <card.icon className="w-5 h-5" />
                          </div>
                        </div>

                        <div className="absolute bottom-4 left-4">
                          <span className="text-[10px] font-black uppercase tracking-widest text-white/90 bg-primary/20 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                            {card.category}
                          </span>
                        </div>
                      </div>

                      {/* Text Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors mb-3">
                          {card.title}
                        </h3>
                        <p className="text-sm text-foreground/60 leading-relaxed line-clamp-3">
                          {card.description}
                        </p>

                        <div className="mt-6 flex items-center gap-2 text-primary font-bold text-sm">
                          Open Feature
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                        </div>
                      </div>
                    </motion.article>
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
