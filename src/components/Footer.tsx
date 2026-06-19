"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { Send, MapPin, Phone, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const { language } = useStore();
  const t = TRANSLATIONS[language];
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const socialLinks = [
    {
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      href: "#",
    },
    {
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      href: "#",
    },
    {
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: "#",
    },
    {
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      ),
      href: "#",
    },
  ];

  return (
    <footer id="footer" className="bg-bg-dark border-t border-black/5 pt-16 pb-8 relative overflow-hidden text-foreground">
      {/* Glow highlight */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[200px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-black/5 pb-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4 text-foreground">
            <h3 className="font-orbitron text-xl font-black tracking-widest">
              SUKKHOO<span className="text-accent"> ELECTRONIC</span>
            </h3>
            <p className="text-xs text-foreground/70 leading-relaxed font-orbitron font-bold tracking-wider uppercase">
              {t.footerSubtitle}
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="h-8 w-8 rounded-full border border-black/10 flex items-center justify-center text-foreground/60 hover:text-accent hover:border-accent hover:shadow-[0_0_10px_rgba(0,119,255,0.2)] transition-all duration-300 bg-black/5"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-orbitron text-xs font-bold text-foreground tracking-wider uppercase">
              {t.showroomNodes}
            </h4>
            <ul className="space-y-2 text-xs text-foreground/70">
              <li>
                <Link href="/#products" className="hover:text-accent transition-colors duration-200">
                  {language === "hi" ? "स्मार्टफोन" : "Smartphones"}
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-accent transition-colors duration-200">
                  {language === "hi" ? "लैपटॉप और कंप्यूटर" : "Laptops & Computing"}
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-accent transition-colors duration-200">
                  {language === "hi" ? "स्मार्ट घड़ियाँ और बायोमेट्रिक्स" : "Smart Watches & Biometrics"}
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-accent transition-colors duration-200">
                  {language === "hi" ? "हाई-एंड ऑडियो" : "High-End Spatial Audio"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Contact */}
          <div className="space-y-4">
            <h4 className="font-orbitron text-xs font-bold text-foreground tracking-wider uppercase">
              {t.navCoords}
            </h4>
            <ul className="space-y-2.5 text-xs text-foreground/70">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent/80 flex-shrink-0" />
                <a 
                  href="https://www.google.com/maps/place/Sukkhoo+electric/@26.8355493,83.8585059,17z/data=!3m1!4b1!4m6!3m5!1s0x3993ed6a47a26c1b:0x7a3524c88a1984fb!8m2!3d26.8355493!4d83.8585059!16s%2Fg%2F11y8j9klkq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors duration-200"
                >
                  Ramkola se Kasiya Road Tekuatar, Purani Bajar Kasiya Kushinagar
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent/80 flex-shrink-0" />
                <a href="tel:+919616756127" className="hover:text-accent transition-colors duration-200">+91 96167 56127</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent/80 flex-shrink-0" />
                <span>samarmaddheshiya0099@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Google Maps */}
          <div className="space-y-4">
            <h4 className="font-orbitron text-xs font-bold text-foreground tracking-wider uppercase">
              {t.newsletterSync}
            </h4>
            <p className="text-xs text-foreground/70">
              {t.newsletterSub}
            </p>
            {subscribed ? (
              <div className="p-3 bg-accent/10 border border-accent/20 rounded text-center text-xs text-accent font-semibold font-mono uppercase tracking-wider">
                {t.securedLink}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder={t.placeholderEmail}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground placeholder-foreground/30 focus:border-accent outline-none font-mono"
                />
                <button
                  type="submit"
                  className="p-2 bg-accent text-white rounded hover:bg-foreground hover:shadow-[0_0_10px_rgba(0,119,255,0.2)] transition-all duration-300 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Futuristic Map Visual Section */}
        <div className="border border-black/5 rounded-lg overflow-hidden bg-black/[0.01] mb-8 relative">
          <div className="p-3 bg-black/[0.03] border-b border-black/5 flex justify-between items-center text-[10px] text-foreground/45 tracking-widest font-mono">
            <span>{t.gridMatrixOnline}</span>
            <span className="text-accent">CYBER HQ VECTOR: [26.8355° N, 83.8585° E]</span>
          </div>
          <div className="h-[260px] w-full relative bg-[#f0f4fa] group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.896792376915!2d83.85593097615024!3d26.835554163148154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993ed6a47a26c1b%3A0x7a3524c88a1984fb!2sSukkhoo%20electric!5e0!3m2!1sen!2sin!4v1718732000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "grayscale(20%) contrast(105%) brightness(95%)" }} 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full transition-all duration-500 group-hover:filter-none"
            ></iframe>
            {/* Hologram scanline */}
            <div className="hologram-scan absolute inset-0 opacity-10 pointer-events-none" />
            <a 
              href="https://www.google.com/maps/place/Sukkhoo+electric/@26.8355493,83.8585059,17z/data=!3m1!4b1!4m6!3m5!1s0x3993ed6a47a26c1b:0x7a3524c88a1984fb!8m2!3d26.8355493!4d83.8585059!16s%2Fg%2F11y8j9klkq"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 right-3 bg-accent text-white text-[9px] font-orbitron font-bold tracking-wider px-3 py-1.5 rounded shadow-[0_0_15px_rgba(0,119,255,0.3)] hover:bg-foreground transition-all duration-300 uppercase"
            >
              {t.launchNavigation}
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-foreground/40 tracking-wider">
          <p>{t.copyrights}</p>
          <div className="flex space-x-4 mt-2 sm:mt-0 font-mono">
            <a href="#" className="hover:text-foreground transition-colors duration-200">
              {t.encryptionProtocols}
            </a>
            <span>|</span>
            <a href="#" className="hover:text-foreground transition-colors duration-200">
              {t.dataPrivacy}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
