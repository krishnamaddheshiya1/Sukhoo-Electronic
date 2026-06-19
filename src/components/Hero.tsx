"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";

export const Hero: React.FC = () => {
  const { language } = useStore();
  const t = TRANSLATIONS[language];

  const stats = [
    { value: "10,000+", label: t.activeCustomers },
    { value: "5,000+", label: t.premiumProducts },
    { value: "99%", label: t.satisfactionRate },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const handleScrollToProducts = () => {
    const productsSec = document.getElementById("products");
    if (productsSec) {
      productsSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToContact = () => {
    const footerSec = document.getElementById("footer");
    if (footerSec) {
      footerSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Typewriter effect state
  const [typedTitle, setTypedTitle] = useState("");
  const [typedSubtitle, setTypedSubtitle] = useState("");

  useEffect(() => {
    setTypedTitle("");
    setTypedSubtitle("");

    const titleText = t.heroTitle;
    const subtitleText = t.heroSubtitle;

    let titleIndex = 0;
    const titleInterval = setInterval(() => {
      if (titleIndex < titleText.length) {
        const char = titleText[titleIndex];
        setTypedTitle((prev) => prev + char);
        titleIndex++;
      }
      
      if (titleIndex >= titleText.length) {
        clearInterval(titleInterval);
        
        // Start typing subtitle after a brief pause
        setTimeout(() => {
          let subtitleIndex = 0;
          const subtitleInterval = setInterval(() => {
            if (subtitleIndex < subtitleText.length) {
              const char = subtitleText[subtitleIndex];
              setTypedSubtitle((prev) => prev + char);
              subtitleIndex++;
            }
            
            if (subtitleIndex >= subtitleText.length) {
              clearInterval(subtitleInterval);
            }
          }, 20); // Faster typing speed for longer subtitle
        }, 200);
      }
    }, 45);

    return () => {
      clearInterval(titleInterval);
    };
  }, [language, t.heroTitle, t.heroSubtitle]);

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center bg-bg-dark tech-grid overflow-hidden pt-12"
    >
      {/* Background glow ambient rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-12 lg:py-24 text-center">
        
        {/* Full-width Centered Typography Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 flex flex-col items-center justify-center"
        >
          {/* Hologram Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent font-orbitron font-bold text-[9px] sm:text-[10px] tracking-widest uppercase shadow-[0_0_10px_rgba(0,229,255,0.1)]">
            <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
            {t.heroBadge}
          </motion.div>

          {/* Headline with Typewriter animation */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-7xl font-orbitron font-extrabold text-foreground tracking-widest leading-none text-glow-white uppercase min-h-[80px] sm:min-h-[100px] lg:min-h-[140px] flex items-center justify-center flex-wrap"
          >
            <span>
              {typedTitle}
              {typedTitle.length < t.heroTitle.length && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="inline-block w-[4px] h-[0.85em] bg-accent ml-1 align-middle"
                />
              )}
            </span>
          </motion.h1>

          {/* Subheading with Typewriter animation */}
          <motion.h2
            variants={itemVariants}
            className="text-base sm:text-lg font-orbitron font-bold text-accent tracking-wider leading-relaxed max-w-2xl text-center min-h-[50px] sm:min-h-[60px]"
          >
            <span>
              {typedSubtitle}
              {typedTitle.length >= t.heroTitle.length && typedSubtitle.length < t.heroSubtitle.length && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="inline-block w-[3px] h-[0.85em] bg-accent ml-1 align-middle"
                />
              )}
            </span>
          </motion.h2>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={handleScrollToProducts}
              className="px-6 sm:px-8 py-3.5 bg-accent text-white font-orbitron font-bold text-xs tracking-wider rounded border border-accent/20 hover:bg-foreground hover:shadow-[0_0_20px_rgba(0,119,255,0.2)] transition-all duration-300 flex items-center gap-2"
            >
              {t.exploreBtn}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={handleScrollToContact}
              className="px-6 sm:px-8 py-3.5 bg-black/5 text-foreground border border-black/10 hover:border-accent hover:text-accent font-orbitron font-bold text-xs tracking-wider rounded transition-all duration-300"
            >
              {t.contactBtn}
            </button>
          </motion.div>

          {/* Founder Signature Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 p-3 rounded-xl border border-black/5 bg-black/[0.01] max-w-sm mx-auto shadow-sm"
          >
            <div className="relative h-12 w-12 rounded-full overflow-hidden border border-accent/20">
              <img src="/owner.jpg" alt="Samar Maddheshiya" className="object-cover h-full w-full" />
            </div>
            <div className="text-left">
              <p className="text-[9px] text-accent font-orbitron font-bold tracking-widest leading-none mb-1">{t.founderRole}</p>
              <p className="text-xs font-bold text-foreground font-orbitron tracking-wide">SAMAR MADDHESHIYA</p>
            </div>
          </motion.div>

          {/* Statistics */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 border-t border-black/5 pt-8 w-full max-w-lg mx-auto"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1.5">
                <p className="text-2xl sm:text-3xl font-orbitron font-black text-foreground text-glow-white">
                  {stat.value}
                </p>
                <p className="text-[9px] tracking-wider text-accent/80 font-semibold uppercase leading-none">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
