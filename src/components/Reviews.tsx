"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Review {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatarInitials: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Alex Thorne",
    role: "AI Lead Architect",
    text: "The Nova-X Pro feels like a gadget straight out of a science fiction movie. The holographic screen projection works flawlessly under any ambient lighting.",
    rating: 5,
    avatarInitials: "AT",
  },
  {
    id: 2,
    name: "Sophia Vane",
    role: "3D VFX Director",
    text: "AeroBlade Quantum is a rendering powerhouse. Processing heavy 8K geometry files is absolute bliss. Delivery drone arrived at my terrace in 22 minutes!",
    rating: 5,
    avatarInitials: "SV",
  },
  {
    id: 3,
    name: "Marcus Sterling",
    role: "Hardware Analyst",
    text: "The Vortex-H9 headphones redefine acoustic engineering. The active neural noise cancellation isolates sub-bass frequencies like nothing else on the market.",
    rating: 5,
    avatarInitials: "MS",
  },
  {
    id: 4,
    name: "Evelyn Reed",
    role: "Quantum Dev Lead",
    text: "Sukkhoo Electronic has established a brand new standard for luxury e-commerce. Their interactive details panel made checking out hardware specs incredibly immersive.",
    rating: 4.8,
    avatarInitials: "ER",
  },
];

import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";

export const Reviews: React.FC = () => {
  const { language } = useStore();
  const t = TRANSLATIONS[language];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const localizedReviews = [
    {
      id: 1,
      name: language === "hi" ? "आलोक शर्मा" : "Alex Thorne",
      role: language === "hi" ? "एआई मुख्य आर्किटेक्ट" : "AI Lead Architect",
      text: language === "hi" 
        ? "नोवा-एक्स प्रो किसी साइंस फिक्शन फिल्म के गैजेट जैसा लगता है। होलोग्राफिक स्क्रीन प्रोजेक्शन किसी भी लाइटिंग में त्रुटिहीन काम करता है।" 
        : "The Nova-X Pro feels like a gadget straight out of a science fiction movie. The holographic screen projection works flawlessly under any ambient lighting.",
      rating: 5,
      avatarInitials: language === "hi" ? "आश" : "AT",
    },
    {
      id: 2,
      name: language === "hi" ? "सोफिया सेन" : "Sophia Vane",
      role: language === "hi" ? "3D वीएफएक्स डायरेक्टर" : "3D VFX Director",
      text: language === "hi" 
        ? "एरोब्लेड क्वांटम एक रेंडरिंग पावरहाउस है। भारी 8K ज्योमेट्री फाइलों को प्रोसेस करना पूर्ण आनंद है। डिलीवरी ड्रोन 22 मिनट में मेरी छत पर आ गया!" 
        : "AeroBlade Quantum is a rendering powerhouse. Processing heavy 8K geometry files is absolute bliss. Delivery drone arrived at my terrace in 22 minutes!",
      rating: 5,
      avatarInitials: language === "hi" ? "सोस" : "SV",
    },
    {
      id: 3,
      name: language === "hi" ? "मानव सिंह" : "Marcus Sterling",
      role: language === "hi" ? "हार्डवेयर विश्लेषक" : "Hardware Analyst",
      text: language === "hi" 
        ? "वोर्टेक्स-H9 हेडफ़ोन ध्वनिक इंजीनियरिंग को फिर से परिभाषित करते हैं। सक्रिय शोर रद्दीकरण बाजार में किसी भी चीज़ की तरह सब-बास आवृत्तियों को अलग करता है।" 
        : "The Vortex-H9 headphones redefine acoustic engineering. The active neural noise cancellation isolates sub-bass frequencies like nothing else on the market.",
      rating: 5,
      avatarInitials: language === "hi" ? "मास" : "MS",
    },
    {
      id: 4,
      name: language === "hi" ? "इशिता राय" : "Evelyn Reed",
      role: language === "hi" ? "क्वांटम देव लीड" : "Quantum Dev Lead",
      text: language === "hi" 
        ? "सुक्खू इलेक्ट्रॉनिक ने लक्जरी ई-कॉमर्स के लिए एक नया मानक स्थापित किया है। उनके इंटरैक्टिव विवरण पैनल ने हार्डवेयर विशिष्टताओं की जांच को अविश्वसनीय रूप से इमर्सिव बना दिया।" 
        : "Sukkhoo Electronic has established a brand new standard for luxury e-commerce. Their interactive details panel made checking out hardware specs incredibly immersive.",
      rating: 4.8,
      avatarInitials: language === "hi" ? "इर" : "ER",
    },
  ];

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? localizedReviews.length - 1 : prev - 1));
  }, [localizedReviews.length]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === localizedReviews.length - 1 ? 0 : prev + 1));
  }, [localizedReviews.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex, handleNext]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 100, damping: 20 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 100, damping: 20 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const currentReview = localizedReviews[currentIndex];

  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-bg-dark border-b border-black/5">
      {/* Background glow highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[200px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] text-accent tracking-[0.3em] font-orbitron font-bold uppercase block mb-3">
            {t.reviewsLabel}
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-foreground tracking-widest text-glow-white uppercase">
            {t.reviewsTitle}
          </h2>
        </div>

        {/* Sliding card */}
        <div className="relative h-[250px] sm:h-[200px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentReview.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full p-6 sm:p-8 rounded-xl border border-black/5 glass bg-black/[0.01] flex flex-col sm:flex-row gap-6 items-start sm:items-center relative"
            >
              {/* Quote Mark background decorator */}
              <Quote className="absolute right-6 bottom-6 h-20 w-20 text-black/[0.02] pointer-events-none" />

              {/* Avatar Photo Frame */}
              <div className="h-16 w-16 rounded-full bg-accent/10 border border-accent/30 flex-shrink-0 flex items-center justify-center font-orbitron text-accent text-lg font-bold glow-blue shadow-[0_0_15px_rgba(0,119,255,0.1)]">
                {currentReview.avatarInitials}
              </div>

              {/* Text Area */}
              <div className="space-y-3 flex-grow">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < Math.floor(currentReview.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-black/20"
                      }`}
                    />
                  ))}
                  <span className="text-[10px] text-foreground/45 ml-2 font-mono">
                    {currentReview.rating} {language === "hi" ? "रेटिंग" : "Rating"}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed italic font-sans">
                  &quot;{currentReview.text}&quot;
                </p>

                <div>
                  <h4 className="font-orbitron font-bold text-xs text-foreground uppercase tracking-wider">
                    {currentReview.name}
                  </h4>
                  <p className="text-[9px] text-accent font-semibold tracking-widest uppercase">
                    {currentReview.role}
                  </p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="p-2 border border-black/10 hover:border-accent hover:text-accent rounded-full bg-black/5 transition-colors duration-200"
          >
            <ChevronLeft className="h-4 w-4 text-foreground" />
          </button>
          
          <div className="flex gap-1.5">
            {localizedReviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "w-6 bg-accent" : "w-1.5 bg-black/20"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2 border border-black/10 hover:border-accent hover:text-accent rounded-full bg-black/5 transition-colors duration-200"
          >
            <ChevronRight className="h-4 w-4 text-foreground" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
