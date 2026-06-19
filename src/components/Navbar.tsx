"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import {
  Search,
  Heart,
  ShoppingBag,
  GitCompare,
  User,
  Menu,
  X,
  Lock,
  Package,
  Settings,
  LogOut,
  Globe
} from "lucide-react";
import { TRANSLATIONS } from "../context/translations";

export const Navbar: React.FC = () => {
  const {
    cart,
    wishlist,
    compareList,
    searchQuery,
    setSearchQuery,
    setCartOpen,
    setWishlistOpen,
    setCompareOpen,
    language,
    setLanguage,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  // Cart total items count
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const t = TRANSLATIONS[language];

  // Exact 4 Navigation Links
  const navLinks = [
    { label: t.navHome, href: "/" },
    { label: t.navProducts, href: "/#products" },
    { label: t.navAbout, href: "/about" },
    { label: t.navContact, href: "/#footer" },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const prevQuery = searchQuery;
    setSearchQuery(val);
    // Auto scroll to products section when user starts typing (from empty to non-empty)
    if (val.trim() !== "" && prevQuery.trim() === "") {
      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
      e.currentTarget.blur();
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-black/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link
            href="/"
            className="font-orbitron text-xl sm:text-2xl font-black tracking-widest text-foreground hover:text-accent transition-colors duration-300 flex items-center gap-2"
          >
            SUKKHOO<span className="text-accent text-glow"> ELECTRONIC</span>
          </Link>

          {/* Nav Links - Desktop (Exactly 3) */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs tracking-widest uppercase text-foreground/75 hover:text-accent transition-colors duration-300 font-semibold font-orbitron"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Bar - Expandable */}
            <div
              className={`relative hidden sm:flex items-center h-10 px-3 rounded-full border transition-all duration-300 ${
                searchFocused
                  ? "border-accent w-48 lg:w-64 bg-accent/5 shadow-[0_0_15px_rgba(0,119,255,0.05)]"
                  : "border-black/10 w-36 lg:w-48 bg-black/5"
              }`}
            >
              <Search className="h-4 w-4 text-foreground/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder={t.searchPlaceholder}
                className="bg-transparent border-none outline-none text-xs text-foreground placeholder-foreground/40 ml-2 w-full"
              />
            </div>

            {/* Compare Button */}
            <button
              onClick={() => setCompareOpen(true)}
              className="p-2 relative rounded-full hover:bg-black/5 transition-all duration-200"
              title="Compare Products"
            >
              <GitCompare className="h-5 w-5 text-foreground/80 hover:text-accent transition-colors duration-200" />
              {compareList.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-accent text-white rounded-full text-[9px] font-black flex items-center justify-center animate-pulse">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="p-2 relative rounded-full hover:bg-black/5 transition-all duration-200"
              title="Wishlist"
            >
              <Heart className="h-5 w-5 text-foreground/80 hover:text-accent transition-colors duration-200" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-accent text-white rounded-full text-[9px] font-black flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="p-2 relative rounded-full hover:bg-black/5 transition-all duration-200"
              title="Cart"
            >
              <ShoppingBag className="h-5 w-5 text-foreground/80 hover:text-accent transition-colors duration-200" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-accent text-white rounded-full text-[9px] font-black flex items-center justify-center shadow-[0_0_10px_rgba(0,119,255,0.2)]">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="px-2.5 py-1.5 rounded-full border border-black/10 hover:border-accent/30 bg-black/5 hover:bg-accent/5 hover:text-accent transition-all duration-300 font-orbitron font-bold text-[9px] tracking-wider flex items-center gap-1.5 hover:shadow-[0_0_10px_rgba(0,119,255,0.05)] cursor-pointer"
              title={language === "en" ? "हिन्दी में अनुवाद करें" : "Translate to English"}
            >
              <Globe className="h-3.5 w-3.5 text-accent animate-pulse" />
              <span>{language === "en" ? "हिन्दी" : "EN"}</span>
            </button>

            {/* Account Trigger */}
            <button
              onClick={() => setAccountOpen(true)}
              className="p-2 rounded-full hover:bg-black/5 transition-all duration-200"
              title="Account"
            >
              <User className="h-5 w-5 text-foreground/80 hover:text-accent transition-colors duration-200" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden rounded-full hover:bg-black/5 transition-all duration-200"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-foreground" />
              ) : (
                <Menu className="h-5 w-5 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden glass border-t border-black/5 py-4 px-6 animate-fade-in flex flex-col gap-4">
            {/* Mobile Search */}
            <div className="relative flex items-center h-10 px-3 rounded-full border border-black/10 bg-black/5">
              <Search className="h-4 w-4 text-foreground/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
                placeholder={t.searchPlaceholder}
                className="bg-transparent border-none outline-none text-xs text-foreground placeholder-foreground/40 ml-2 w-full"
              />
            </div>
            {/* Mobile Links */}
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs tracking-wider uppercase text-foreground/80 hover:text-accent transition-colors duration-200 py-2 border-b border-black/5 font-semibold font-orbitron"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Account Drawer Overlay */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setAccountOpen(false)}
          />
          <div className="relative w-full max-w-md h-full bg-[#f9f9fb] border-l border-black/5 flex flex-col p-6 shadow-2xl animate-slide-left z-10">
            <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-accent" />
                <h2 className="font-orbitron text-lg font-bold text-foreground tracking-wider">
                  {t.accountTitle}
                </h2>
              </div>
              <button
                onClick={() => setAccountOpen(false)}
                className="p-1 rounded-full hover:bg-black/5 text-foreground/60 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Account Settings Layout */}
            <div className="flex-1 overflow-y-auto space-y-6 scrollbar-thin text-foreground">
              {/* User Bio */}
              <div className="p-4 rounded border border-black/5 bg-black/[0.02] flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 border border-accent flex items-center justify-center font-orbitron text-accent text-lg font-black shadow-[0_0_10px_rgba(0,119,255,0.1)]">
                  JD
                </div>
                <div>
                  <h3 className="text-foreground text-sm font-semibold">John Doe</h3>
                  <p className="text-[10px] text-foreground/50 tracking-wider font-mono">
                    NEXUS MEMBER since 2026
                  </p>
                </div>
              </div>

              {/* Order Status */}
              <div>
                <h4 className="text-[10px] text-accent font-orbitron font-bold tracking-widest mb-3 uppercase">
                  {t.activeOrders}
                </h4>
                <div className="border border-black/5 bg-black/[0.01] rounded p-4 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-foreground/70" />
                      <span className="text-foreground/80 font-medium font-mono">#EV-920485</span>
                    </div>
                    <span className="px-2 py-0.5 bg-accent/10 border border-accent/20 text-accent rounded-full text-[9px] font-bold">
                      {t.inTransit}
                    </span>
                  </div>
                  <p className="text-[11px] text-foreground/60">
                    AeroBlade Quantum Laptop - Titanium Cyan
                  </p>
                  <div className="w-full bg-black/5 h-1 rounded-full overflow-hidden mt-1">
                    <div className="bg-accent h-full w-[65%]" />
                  </div>
                  <div className="flex justify-between text-[9px] text-foreground/40">
                    <span>{t.placed}</span>
                    <span>{t.delivery}</span>
                  </div>
                </div>
              </div>

              {/* Account Quick Actions */}
              <div className="space-y-2">
                <h4 className="text-[10px] text-accent font-orbitron font-bold tracking-widest mb-3 uppercase">
                  {t.settingsTitle}
                </h4>
                <button className="w-full flex items-center gap-3 p-3 text-xs text-foreground/75 hover:text-foreground border border-black/5 hover:border-accent/30 bg-black/[0.01] hover:bg-accent/5 rounded transition-all duration-200 text-left">
                  <Settings className="h-4 w-4" />
                  <span>{t.telemetry}</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 text-xs text-foreground/75 hover:text-foreground border border-black/5 hover:border-accent/30 bg-black/[0.01] hover:bg-accent/5 rounded transition-all duration-200 text-left">
                  <Lock className="h-4 w-4" />
                  <span>{t.security}</span>
                </button>
              </div>
            </div>

            {/* Logout Footer */}
            <div className="border-t border-black/5 pt-4 mt-6">
              <button className="w-full flex items-center justify-center gap-2 p-3 text-xs text-red-500 hover:text-red-600 border border-red-500/10 hover:border-red-500/30 bg-red-500/5 hover:bg-red-500/10 rounded transition-all duration-200 font-semibold">
                <LogOut className="h-4 w-4" />
                <span>{t.logout}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
