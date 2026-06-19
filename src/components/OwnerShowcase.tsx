"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Cpu } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";

export const OwnerShowcase: React.FC = () => {
  const { language } = useStore();
  const t = TRANSLATIONS[language];

  const credentials = [
    { 
      icon: <Award className="h-4 w-4 text-accent" />, 
      title: language === "hi" ? "नवाचार नेतृत्व" : "INNOVATION LEAD", 
      desc: language === "hi" ? "शीर्ष 40 टेक अधिकारी" : "Top 40 Under 40 Tech Executives" 
    },
    { 
      icon: <ShieldCheck className="h-4 w-4 text-accent" />, 
      title: language === "hi" ? "असली के लिए प्रतिबद्ध" : "GENUINE COMMITTED", 
      desc: language === "hi" ? "सत्यापित प्रीमियम आपूर्ति" : "Verified Premium Supply Lines" 
    },
    { 
      icon: <Cpu className="h-4 w-4 text-accent" />, 
      title: language === "hi" ? "क्वांटम भविष्य" : "QUANTUM FUTURE", 
      desc: language === "hi" ? "पेटेंट होलोग्राफिक डिजाइन" : "Patented Holographic Design Hubs" 
    },
  ];

  return (
    <section id="owner" className="py-24 relative overflow-hidden bg-bg-dark border-y border-black/5">
      {/* Background glow highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[300px] h-[300px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Cinematic Image Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-xl overflow-hidden border border-black/10 glow-blue hologram-scan group">
              {/* Overlay Grid */}
              <div className="tech-grid absolute inset-0 opacity-10" />
              
              <Image
                src="/owner.jpg"
                alt="Founder & CEO portrait"
                fill
                sizes="(max-w-400px) 100vw, 400px"
                priority
                className="object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
              />

              {/* Holographic borders and glowing corners */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-accent" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-accent" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-accent" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-accent" />

              {/* Status indicator badge */}
              <div className="absolute bottom-6 left-6 right-6 p-3 bg-white/90 backdrop-blur-md border border-black/5 rounded text-left">
                <p className="text-[9px] text-accent font-orbitron font-bold tracking-widest">
                  {language === "hi" ? "नेक्सस सत्यापित पहचान" : "NEXUS VERIFIED IDENTITY"}
                </p>
                <p className="text-foreground text-xs font-bold font-mono">ID: SEC-CEO-2035-A9</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative & Biography */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-3">
              <span className="text-[10px] text-accent tracking-[0.3em] font-orbitron font-bold uppercase block">
                {t.navAbout}
              </span>
              <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-foreground tracking-widest text-glow-white uppercase">
                {language === "hi" ? "सुक्खू इलेक्ट्रॉनिक के बारे में" : "About Sukkhoo Electronic"}
              </h2>
              <p className="text-xs text-accent font-orbitron font-bold tracking-widest uppercase">
                {t.founderRole}: SAMAR MADDHESHIYA
              </p>
            </div>

            <p className="text-sm text-foreground/70 leading-relaxed font-sans max-w-2xl">
              {language === "hi" 
                ? "सुक्खू इलेक्ट्रॉनिक एक आधुनिक इलेक्ट्रॉनिक्स स्टोर है जो ग्राहकों को गुणवत्तापूर्ण इलेक्ट्रॉनिक उत्पाद और प्रौद्योगिकी समाधान प्रदान करने के लिए समर्पित है। हमारा मिशन ग्राहकों को विश्वसनीय, अभिनव और मूल्य-संचालित इलेक्ट्रॉनिक्स खोजने में मदद करना है जो उनकी जीवनशैली को बढ़ाते हैं। हम उत्कृष्ट ग्राहक सेवा और विश्वास बनाए रखते हुए लगातार नवीनतम गैजेट, एक्सेसरीज़, घरेलू उपकरण और स्मार्ट प्रौद्योगिकी उत्पादों का प्रदर्शन करते हैं।" 
                : "Sukkhoo Electronic is a modern electronics store dedicated to providing customers with quality electronic products and technology solutions. Our mission is to help customers discover reliable, innovative, and value-driven electronics that enhance their lifestyle. We continuously showcase the latest gadgets, accessories, home appliances, and smart technology products while maintaining excellent customer service and trust."}
            </p>

            {/* Signature Block */}
            <div className="border-t border-black/5 pt-6 max-w-sm">
              <span className="text-[9px] text-foreground/45 font-mono tracking-widest uppercase block mb-3">
                {language === "hi" ? "प्राधिकरण हस्ताक्षर" : "AUTHORIZATION SIGNATURE"}
              </span>
              <div className="h-16 flex items-center relative">
                {/* SVG Animated Signature line */}
                <svg className="w-48 h-12 text-accent" viewBox="0 0 200 50" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10,35 Q30,5 50,35 T90,25 Q120,5 140,35 T190,15" strokeLinecap="round" className="animate-pulse" />
                </svg>
                <div className="absolute right-0 top-0 p-2 bg-accent/10 border border-accent/30 rounded font-mono text-[9px] text-accent font-bold">
                  {language === "hi" ? "स्थिति: स्वीकृत" : "STATUS: APPROVED"}
                </div>
              </div>
            </div>

            {/* Achievement Badges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-black/5 pt-8">
              {credentials.map((cred, idx) => (
                <div key={idx} className="p-4 rounded border border-black/5 bg-black/[0.01] space-y-2">
                  <div className="h-8 w-8 rounded bg-accent/5 border border-accent/20 flex items-center justify-center">
                    {cred.icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] text-foreground font-orbitron font-bold tracking-wider uppercase">
                      {cred.title}
                    </h4>
                    <p className="text-[10px] text-foreground/50">
                      {cred.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default OwnerShowcase;
