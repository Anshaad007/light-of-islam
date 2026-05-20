"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Compass, Star, Bell, BookOpen, Clock, Heart, Sparkles, Library, Flower, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Quran", href: "/quran", icon: BookOpen },
  { name: "Prayer", href: "/prayer-times", icon: Clock },
  { name: "Ilm", href: "/ilm", icon: Library },
  { name: "Sisters", href: "/sisters", icon: Flower },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-0 md:p-4 pointer-events-none">
      <motion.header
        layout
        initial={false}
        transition={{ 
          type: "spring", 
          stiffness: 200, 
          damping: 30,
          opacity: { duration: 0.5 }
        }}
        className={cn(
          "transition-all pointer-events-auto overflow-hidden",
          isScrolled
            ? "w-[95%] md:w-full max-w-5xl bg-background/70 backdrop-blur-xl border border-border/40 py-2.5 px-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] mt-2"
            : "w-full bg-background/10 backdrop-blur-sm border-b border-border/10 py-6 px-8 rounded-none mt-0"
        )}
      >
        <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full group-hover:bg-primary/40 transition-colors" />
            <div className="relative bg-primary p-2.5 rounded-xl text-primary-foreground transition-all group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-primary/25">
              <Moon className="w-5 h-5 fill-current" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-primary leading-none">Light of Islam</span>
            <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] leading-none mt-1">Nurturing Faith</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-foreground/60 hover:text-primary transition-all px-4 py-2 rounded-xl hover:bg-primary/5 flex items-center gap-2 group/link"
            >
              <link.icon className="w-4 h-4 transition-transform group-hover/link:-rotate-12" />
              {link.name}
            </Link>
          ))}
        </nav>


        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 rounded-xl bg-primary/5 hover:bg-primary/10 text-primary transition-all active:scale-90 border border-primary/10"
            aria-label="Toggle theme"
          >
            {mounted && (theme === "dark" ? (
              <Sun className="w-5 h-5 animate-in zoom-in duration-300" />
            ) : (
              <Moon className="w-5 h-5 animate-in zoom-in duration-300" />
            ))}
          </button>

          <Link
            href="#login"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20"
          >
            Sign In
          </Link>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 text-foreground/80 hover:text-primary transition-colors"
                >
                  <link.icon className="w-5 h-5" />
                  <span className="font-medium">{link.name}</span>
                </Link>
              ))}
              <Link
                href="#login"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 w-full inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-base font-medium text-primary-foreground"
              >
                Sign In
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.header>
    </div>
  );
}
