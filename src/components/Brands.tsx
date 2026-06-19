"use client";

import React from "react";

export const Brands: React.FC = () => {
  const brandList = ["APPLE", "SAMSUNG", "SONY", "DELL", "HP", "ASUS", "LENOVO", "JBL"];

  // Duplicate brand array to make the infinite scroll continuous
  const duplicatedBrands = [...brandList, ...brandList, ...brandList];

  return (
    <section className="bg-bg-dark border-t border-black/5 py-12 overflow-hidden relative">
      {/* Left/Right blur shadows to mask the scroll edge */}
      <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-bg-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-bg-dark to-transparent z-10 pointer-events-none" />

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        .marquee-container {
          display: flex;
          width: 300%;
          animation: marquee 20s linear infinite;
        }
        .marquee-container:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <span className="text-[9px] text-foreground/35 tracking-[0.3em] font-orbitron font-bold uppercase">
          TRUSTED COLLABORATIVE NODES
        </span>
      </div>

      <div className="marquee-container">
        {duplicatedBrands.map((brand, idx) => (
          <div
            key={idx}
            className="flex-1 text-center py-4 font-orbitron text-xl sm:text-2xl font-black tracking-[0.2em] text-foreground/15 hover:text-accent hover:text-glow transition-all duration-300 cursor-pointer"
          >
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brands;
