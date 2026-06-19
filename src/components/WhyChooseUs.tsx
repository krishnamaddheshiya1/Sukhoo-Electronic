"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Tag, PhoneCall, Package, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";

export const WhyChooseUs: React.FC = () => {
  const { language } = useStore();
  const t = TRANSLATIONS[language];

  const points = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-accent" />,
      title: language === "hi" ? "प्रीमियम गुणवत्ता इलेक्ट्रॉनिक्स" : "Premium Quality Electronics",
      desc: language === "hi" ? "हम यह सुनिश्चित करते हैं कि हमारे सभी उत्पाद उच्चतम उद्योग मानकों को पूरा करें, जो विश्वसनीयता और बेहतर प्रदर्शन प्रदान करते हैं।" : "We ensure that all our products meet the highest industry standards, delivering reliability and superior performance.",
    },
    {
      icon: <Cpu className="h-6 w-6 text-accent" />,
      title: language === "hi" ? "नवीनतम तकनीक उत्पाद" : "Latest Technology Products",
      desc: language === "hi" ? "अत्याधुनिक गैजेट्स और आधुनिक तकनीकी समाधानों के हमारे क्यूरेटेड चयन के साथ आगे रहें।" : "Stay ahead of the curve with our curated selection of cutting-edge gadgets and modern tech solutions.",
    },
    {
      icon: <Tag className="h-6 w-6 text-accent" />,
      title: language === "hi" ? "प्रतिस्पर्धी मूल्य निर्धारण" : "Competitive Pricing",
      desc: language === "hi" ? "पारदर्शी मूल्य निर्धारण और शीर्ष स्तर के इलेक्ट्रॉनिक्स के साथ अपने निवेश का सर्वोत्तम मूल्य प्राप्त करें जो आपके बजट में फिट बैठता है।" : "Get the best value for your investment with transparent pricing and top-tier electronics that fit your budget.",
    },
    {
      icon: <PhoneCall className="h-6 w-6 text-accent" />,
      title: language === "hi" ? "विश्वसनीय ग्राहक सेवा" : "Trusted Customer Service",
      desc: language === "hi" ? "हमारी ग्राहक सेवा टीम आपकी खरीदारी यात्रा के हर चरण में आपका समर्थन करने के लिए समर्पित है।" : "Our customer care team is dedicated to supporting you at every stage of your shopping journey.",
    },
    {
      icon: <Package className="h-6 w-6 text-accent" />,
      title: language === "hi" ? "विस्तृत उत्पाद चयन" : "Wide Product Selection",
      desc: language === "hi" ? "घरेलू उपकरणों से लेकर सामरिक उपकरणों और व्यक्तिगत स्मार्ट गैजेट्स तक, अपनी ज़रूरत की हर चीज़ एक ही स्थान पर पाएं।" : "From home appliances to tactical tools and personal smart gadgets, find everything you need in one place.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-accent" />,
      title: language === "hi" ? "आधुनिक खरीदारी अनुभव" : "Modern Shopping Experience",
      desc: language === "hi" ? "तकनीक की खोज और खरीद को आसान और सहज बनाने के लिए डिज़ाइन किए गए एक निर्बाध, इंटरैक्टिव स्टोरफ्रंट का आनंद लें।" : "Enjoy a seamless, interactive storefront designed to make discovering and buying tech easy and intuitive.",
    },
  ];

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
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="why-choose-us" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background glow highlights */}
      <div className="absolute top-1/4 left-0 w-[300px] h-[300px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] text-accent tracking-[0.3em] font-orbitron font-bold uppercase block mb-3">
            {language === "hi" ? "मूल्य आश्वासन" : "Value Assurances"}
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-foreground tracking-widest text-glow-white uppercase">
            {language === "hi" ? "सुक्खू इलेक्ट्रॉनिक क्यों चुनें?" : "WHY CHOOSE SUKKHOO ELECTRONIC?"}
          </h2>
          <p className="mt-4 text-xs text-foreground/60 max-w-xl mx-auto leading-relaxed">
            {language === "hi" 
              ? "हमारा स्टोरफ्रंट और सेवा संरचनाएं सर्वोत्तम इलेक्ट्रॉनिक्स खरीदारी अनुभव प्रदान करने के लिए समर्पित हैं।" 
              : "Our storefront and service structures are dedicated to providing the ultimate electronics shopping experience."}
          </p>
        </div>

        {/* Assurances Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {points.map((pt, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="p-6 rounded-xl border border-black/5 bg-black/[0.01] hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 relative group"
            >
              {/* Corner decorative lights */}
              <div className="absolute top-0 right-0 w-2 h-2 bg-accent/10 rounded-bl group-hover:bg-accent transition-colors duration-300" />
              
              <div className="h-12 w-12 rounded border border-black/10 bg-black/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {pt.icon}
              </div>

              <h3 className="font-orbitron font-extrabold text-foreground text-sm tracking-wider uppercase mb-3 group-hover:text-accent transition-colors duration-200">
                {pt.title}
              </h3>
              
              <p className="text-xs text-foreground/60 leading-relaxed font-sans">
                {pt.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
