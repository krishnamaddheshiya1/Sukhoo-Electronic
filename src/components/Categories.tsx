"use client";

import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { motion } from "framer-motion";
import {
  Smartphone,
  Laptop,
  Gamepad2,
  Headphones,
  Watch,
  Camera,
  Sliders,
  Wind,
  Lightbulb,
  Wrench
} from "lucide-react";

export const Categories: React.FC = () => {
  const { products, selectedCategory, setSelectedCategory, language } = useStore();
  const t = TRANSLATIONS[language];

  const getCategoryCount = (catName: string) => {
    return products.filter((p) => p.category === catName).length;
  };

  const categories = [
    { name: "Smartphones", displayName: language === "hi" ? "स्मार्टफोन" : "Smartphones", icon: <Smartphone className="h-6 w-6" /> },
    { name: "Laptops", displayName: language === "hi" ? "लैपटॉप" : "Laptops", icon: <Laptop className="h-6 w-6" /> },
    { name: "Gaming", displayName: language === "hi" ? "गेमिंग" : "Gaming", icon: <Gamepad2 className="h-6 w-6" /> },
    { name: "Audio", displayName: language === "hi" ? "ऑडियो" : "Audio", icon: <Headphones className="h-6 w-6" /> },
    { name: "Smart Watches", displayName: language === "hi" ? "स्मार्ट घड़ियाँ" : "Smart Watches", icon: <Watch className="h-6 w-6" /> },
    { name: "Cameras", displayName: language === "hi" ? "कैमरा" : "Cameras", icon: <Camera className="h-6 w-6" /> },
    { name: "Accessories", displayName: language === "hi" ? "एक्सेसरीज" : "Accessories", icon: <Sliders className="h-6 w-6" /> },
    { name: "Home Appliances", displayName: language === "hi" ? "घरेलू उपकरण" : "Home Appliances", icon: <Wind className="h-6 w-6" /> },
    { name: "Tools & Lighting", displayName: language === "hi" ? "उपकरण और लाइटिंग" : "Tools & Lighting", icon: <Lightbulb className="h-6 w-6" /> },
    { name: "Tools & Hardware", displayName: language === "hi" ? "उपकरण और हार्डवेयर" : "Tools & Hardware", icon: <Wrench className="h-6 w-6" /> },
  ];

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName);
    // Smooth scroll down to products listing section
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } },
  };

  return (
    <section id="categories" className="py-24 relative bg-bg-dark border-b border-black/5">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] text-accent tracking-[0.3em] font-orbitron font-bold uppercase block mb-3">
            {t.catLabel}
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-foreground tracking-widest text-glow-white uppercase">
            {t.catTitle}
          </h2>
          <p className="mt-4 text-xs text-foreground/60 max-w-xl mx-auto leading-relaxed">
            {t.catDesc}
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
        >
          {/* Add 'All Products' category option */}
          <motion.div
            variants={cardVariants}
            onClick={() => handleCategorySelect("All")}
            className={`p-6 rounded-lg border text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden group ${
              selectedCategory === "All"
                ? "bg-accent/10 border-accent shadow-[0_0_15px_rgba(0,119,255,0.2)]"
                : "bg-black/[0.01] border-black/5 hover:border-accent/30 hover:bg-accent/5 hover:shadow-[0_8px_15px_rgba(0,119,255,0.03)]"
            }`}
          >
            <div className={`h-12 w-12 rounded-full border flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
              selectedCategory === "All" ? "border-accent/40 bg-accent/10 text-accent" : "border-black/10 bg-black/5 text-foreground/60 group-hover:text-accent group-hover:border-accent/20"
            }`}>
              <Sliders className="h-5 w-5" />
            </div>
            <h3 className="font-orbitron text-[10px] sm:text-xs font-bold text-foreground tracking-wider uppercase">
              {language === "hi" ? "सभी उत्पाद" : "All Products"}
            </h3>
            <p className="text-[9px] text-foreground/45 mt-1 font-mono">
              {products.length} {language === "hi" ? "उत्पाद" : "Products"}
            </p>
          </motion.div>

          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={cardVariants}
              onClick={() => handleCategorySelect(cat.name)}
              className={`p-6 rounded-lg border text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                selectedCategory === cat.name
                  ? "bg-accent/10 border-accent shadow-[0_0_15px_rgba(0,119,255,0.2)]"
                  : "bg-black/[0.01] border-black/5 hover:border-accent/30 hover:bg-accent/5 hover:shadow-[0_8px_15px_rgba(0,119,255,0.03)]"
              }`}
            >
              <div className={`h-12 w-12 rounded-full border flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
                selectedCategory === cat.name ? "border-accent/40 bg-accent/10 text-accent" : "border-black/10 bg-black/5 text-foreground/60 group-hover:text-accent group-hover:border-accent/20"
              }`}>
                {cat.icon}
              </div>
              <h3 className="font-orbitron text-[10px] sm:text-xs font-bold text-foreground tracking-wider uppercase">
                {cat.displayName}
              </h3>
              <p className="text-[9px] text-foreground/45 mt-1 font-mono">
                {getCategoryCount(cat.name) > 0
                  ? `${getCategoryCount(cat.name)} ${
                      language === "hi"
                        ? "उत्पाद"
                        : getCategoryCount(cat.name) === 1
                        ? "Product"
                        : "Products"
                    }`
                  : language === "hi"
                  ? "जल्द आ रहा है"
                  : "Coming Soon"}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Categories;
