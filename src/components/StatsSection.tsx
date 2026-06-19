"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

import { useStore } from "@/context/StoreContext";

interface CounterProps {
  target: number;
  suffix: string;
  duration?: number;
}

const CountUp: React.FC<CounterProps> = ({ target, suffix, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const totalSteps = 60;
    const stepTime = duration / totalSteps;
    const increment = Math.ceil(end / totalSteps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl text-foreground text-glow-white">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const { language } = useStore();
  const stats = [
    { target: 10000, suffix: "+", label: language === "hi" ? "सक्रिय ग्राहक" : "ACTIVE CUSTOMERS" },
    { target: 50000, suffix: "+", label: language === "hi" ? "वितरित ऑर्डर" : "DELIVERED ORDERS" },
    { target: 5000, suffix: "+", label: language === "hi" ? "प्रीमियम उत्पाद" : "PREMIUM PRODUCTS" },
    { target: 150, suffix: "+", label: language === "hi" ? "अभिजात वर्ग ब्रांड" : "ELITE BRANDS" },
  ];

  return (
    <section className="relative overflow-hidden bg-bg-dark border-t border-b border-black/5 py-16">
      {/* Mesh grid background */}
      <div className="tech-grid absolute inset-0 opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2 relative">
              {/* Vertical divider on desktop */}
              {idx < 3 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-black/10" />
              )}
              
              <div className="block">
                <CountUp target={stat.target} suffix={stat.suffix} />
              </div>
              
              <p className="text-[10px] sm:text-xs text-accent tracking-[0.2em] font-orbitron font-bold uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
