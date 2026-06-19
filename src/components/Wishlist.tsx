"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { X, Heart, ShoppingCart, Trash2 } from "lucide-react";

export const Wishlist: React.FC = () => {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    openContact,
    language,
  } = useStore();

  const t = TRANSLATIONS[language];
  const currencySymbol = language === "hi" ? "₹" : "$";

  if (!wishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setWishlistOpen(false)}
      />
      <div className="relative w-full max-w-md h-full bg-[#f9f9fb] border-l border-black/5 flex flex-col p-6 shadow-2xl animate-slide-left z-10 text-foreground">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-accent animate-pulse" />
            <h2 className="font-orbitron text-lg font-bold text-foreground tracking-wider uppercase">
              {t.wishlistTitle}
            </h2>
          </div>
          <button
            onClick={() => setWishlistOpen(false)}
            className="p-1 rounded-full hover:bg-black/5 text-foreground/60 hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-foreground/40 gap-3">
              <Heart className="h-12 w-12 text-foreground/10" />
              <p className="text-sm">{t.wishlistEmpty}</p>
              <button
                onClick={() => setWishlistOpen(false)}
                className="mt-2 text-xs text-accent font-semibold hover:underline cursor-pointer"
              >
                {language === "hi" ? "उत्पाद देखने चलें" : "Go Explore Products"}
              </button>
            </div>
          ) : (
            wishlist.map((product) => (
              <div
                key={product.id}
                className="p-3 rounded border border-black/5 bg-black/[0.01] flex gap-3 relative"
              >
                <div className="h-16 w-16 bg-black/5 rounded border border-black/5 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {product.image && product.image !== "/electronics.png" ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="h-10 w-10 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center text-[10px] text-accent font-bold">
                      {product.modelType.substring(0, 3).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-foreground text-xs font-bold uppercase tracking-wider">
                      {product.name}
                    </h3>
                    {product.isContactOnly ? (
                      <p className="text-[10px] text-accent mt-0.5 font-bold uppercase tracking-wider">
                        {language === "hi" ? "कीमत के लिए संपर्क करें" : "Contact for Price"}
                      </p>
                    ) : (
                      <p className="text-[10px] text-foreground/50 mt-0.5 font-mono">
                        {currencySymbol}{product.price.toLocaleString()}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    {product.isContactOnly ? (
                      <button
                        onClick={() => {
                          setWishlistOpen(false);
                          openContact(product);
                        }}
                        className="px-3 py-1 bg-accent/10 border border-accent/30 hover:bg-accent hover:text-white text-accent hover:shadow-[0_0_10px_rgba(0,119,255,0.2)] text-[10px] rounded font-bold flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                      >
                        {language === "hi" ? "संपर्क करें" : "CONTACT ME"}
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          addToCart(product);
                          toggleWishlist(product);
                        }}
                        className="px-3 py-1 bg-accent/10 border border-accent/30 hover:bg-accent hover:text-white text-accent hover:shadow-[0_0_10px_rgba(0,119,255,0.2)] text-[10px] rounded font-bold flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        {language === "hi" ? "कार्ट में भेजें" : "MOVE TO CART"}
                      </button>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-2 right-2 text-foreground/40 hover:text-red-600 p-1 rounded transition-colors duration-200"
                  title={language === "hi" ? "विशलिस्ट से हटाएं" : "Remove from wishlist"}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
