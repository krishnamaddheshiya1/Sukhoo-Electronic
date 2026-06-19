"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageSquare, Mail, MapPin, Shield, ExternalLink } from "lucide-react";

export const ContactModal: React.FC = () => {
  const { contactOpen, contactProduct, setContactOpen, language } = useStore();

  if (!contactOpen) return null;

  const t = TRANSLATIONS[language];
  const phoneNumber = "+91 96167 56127";
  const rawPhoneNumber = phoneNumber.replace(/[^+\d]/g, "");
  const ownerName = "Samar Maddheshiya";
  const emailAddress = "samarmaddheshiya0099@gmail.com";

  // Pre-filled WhatsApp text
  const whatsappText = contactProduct
    ? (language === "hi"
      ? `नमस्ते सुक्खू इलेक्ट्रॉनिक, मुझे इस उत्पाद को खरीदने में रुचि है: *${contactProduct.name}* (ID: ${contactProduct.id})। कृपया मूल्य और उपलब्धता का विवरण प्रदान करें।`
      : `Hello Sukkhoo Electronic, I am interested in purchasing the product: *${contactProduct.name}* (ID: ${contactProduct.id}). Please provide pricing and availability details.`)
    : (language === "hi"
      ? `नमस्ते सुक्खू इलेक्ट्रॉनिक, मैं आपके उत्पादों के बारे में पूछताछ करना चाहता हूँ।`
      : `Hello Sukkhoo Electronic, I would like to make an inquiry about your products.`);

  const whatsappUrl = `https://wa.me/${rawPhoneNumber}?text=${encodeURIComponent(whatsappText)}`;
  const mailToUrl = contactProduct
    ? `mailto:${emailAddress}?subject=Product Inquiry: ${encodeURIComponent(contactProduct.name)}&body=${encodeURIComponent(
        language === "hi"
          ? `नमस्ते सुक्खू इलेक्ट्रॉनिक,\n\nवेब उत्पाद: ${contactProduct.name} (ID: ${contactProduct.id})\n\n`
          : `Hello Sukkhoo Electronic,\n\nWeb Product: ${contactProduct.name} (ID: ${contactProduct.id})\n\n`
      )}`
    : `mailto:${emailAddress}?subject=Store Inquiry`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={() => setContactOpen(false)}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-lg bg-bg-dark border border-accent/20 hover:border-accent/40 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,119,255,0.15)] p-6 z-10 text-foreground text-left"
        >
          {/* Hologram scanline overlay */}
          <div className="hologram-scan absolute inset-0 opacity-5 pointer-events-none" />

          {/* Glowing accents */}
          <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-accent/60" />
          <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-accent/60" />
          <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-accent/60" />
          <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-accent/60" />

          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent animate-pulse" />
              <h2 className="font-orbitron text-base sm:text-lg font-black tracking-widest text-glow-white">
                {t.contactPath}
              </h2>
            </div>
            <button
              onClick={() => setContactOpen(false)}
              className="p-1 rounded-full border border-black/10 hover:border-accent/40 hover:bg-accent/5 text-foreground/60 hover:text-accent transition-all duration-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Product Segment Display (If modal opened for a product) */}
          {contactProduct && (
            <div className="mb-5 p-3.5 rounded-lg border border-accent/10 bg-accent/5 flex gap-4 items-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />
              
              <div className="h-16 w-16 bg-black/10 border border-black/5 rounded flex items-center justify-center overflow-hidden flex-shrink-0">
                {contactProduct.image && contactProduct.image !== "/electronics.png" ? (
                  <img
                    src={contactProduct.image}
                    alt={contactProduct.name}
                    className="h-full w-full object-contain filter group-hover:scale-105 transition-all duration-300"
                  />
                ) : (
                  <div className="h-10 w-10 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center text-[10px] text-accent font-bold">
                    {contactProduct.modelType.substring(0, 3).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="flex-grow min-w-0">
                <span className="text-[8px] text-accent font-orbitron font-bold tracking-widest uppercase">
                  {t.inquiryProduct}
                </span>
                <h3 className="font-orbitron font-bold text-foreground text-xs sm:text-sm tracking-wide uppercase truncate mt-0.5">
                  {contactProduct.name}
                </h3>
                <p className="text-[10px] text-foreground/50 line-clamp-1 mt-0.5">
                  {contactProduct.description}
                </p>
              </div>
            </div>
          )}

          {/* Founder Bio Info */}
          <div className="flex items-center gap-4 border-b border-black/5 pb-4 mb-5">
            <div className="relative h-12 w-12 rounded-full overflow-hidden border border-accent/20 flex-shrink-0">
              <img
                src="/owner.jpg"
                alt="Samar Maddheshiya Portrait"
                className="object-cover h-full w-full grayscale"
              />
            </div>
            <div>
              <p className="text-[9px] text-accent font-orbitron font-bold tracking-widest">
                {language === "hi" ? "मालिक और संस्थापक" : "OWNER & FOUNDER"}
              </p>
              <h4 className="font-orbitron font-bold text-foreground text-sm tracking-wider uppercase mt-0.5">
                {ownerName}
              </h4>
              <p className="text-[10px] text-foreground/45 flex items-center gap-1 font-mono">
                <MapPin className="h-3 w-3 text-accent" /> 
                <a 
                  href="https://www.google.com/maps/place/Sukkhoo+electric/@26.8355493,83.8585059,17z/data=!3m1!4b1!4m6!3m5!1s0x3993ed6a47a26c1b:0x7a3524c88a1984fb!8m2!3d26.8355493!4d83.8585059!16s%2Fg%2F11y8j9klkq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors duration-200"
                >
                  Ramkola se Kasiya Road Tekuatar, Purani Bajar Kasiya Kushinagar
                </a>
              </p>
            </div>
          </div>

          {/* Action CTAs Grid */}
          <div className="space-y-3 font-orbitron text-xs">
            {/* Phone Call Callout */}
            <a
              href={`tel:${rawPhoneNumber}`}
              className="flex items-center justify-between p-3.5 border border-black/5 hover:border-accent/40 bg-black/[0.01] hover:bg-accent/5 rounded-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-[11px] tracking-wider uppercase">{t.voiceCall}</h5>
                  <p className="text-[10px] text-foreground/50 font-mono tracking-normal mt-0.5">{phoneNumber}</p>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200" />
            </a>

            {/* WhatsApp Callout */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 border border-black/5 hover:border-accent/40 bg-black/[0.01] hover:bg-accent/5 rounded-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-green-500/10 border border-green-500/20 text-green-500 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-[11px] tracking-wider uppercase">{t.whatsappDirect}</h5>
                  <p className="text-[10px] text-foreground/50 tracking-normal mt-0.5 font-sans">{t.whatsappSub}</p>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200" />
            </a>

            {/* Email Inquiry Callout */}
            <a
              href={mailToUrl}
              className="flex items-center justify-between p-3.5 border border-black/5 hover:border-accent/40 bg-black/[0.01] hover:bg-accent/5 rounded-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-500 flex items-center justify-center">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-[11px] tracking-wider uppercase">{t.encryptedEmail}</h5>
                  <p className="text-[10px] text-foreground/50 font-mono tracking-normal mt-0.5">{emailAddress}</p>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200" />
            </a>

            {/* Google Maps Callout */}
            <a
              href="https://www.google.com/maps/place/Sukkhoo+electric/@26.8355493,83.8585059,17z/data=!3m1!4b1!4m6!3m5!1s0x3993ed6a47a26c1b:0x7a3524c88a1984fb!8m2!3d26.8355493!4d83.8585059!16s%2Fg%2F11y8j9klkq"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 border border-black/5 hover:border-accent/40 bg-black/[0.01] hover:bg-accent/5 rounded-lg transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-[11px] tracking-wider uppercase">{t.mapsNav}</h5>
                  <p className="text-[10px] text-foreground/50 tracking-normal mt-0.5 font-sans">{t.mapsSub}</p>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200" />
            </a>
          </div>

          <div className="mt-6 text-center">
            <span className="text-[8px] text-foreground/30 tracking-[0.2em] font-mono">
              {t.versionLabel}
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ContactModal;
