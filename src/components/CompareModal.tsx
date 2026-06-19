"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { X, Trash2, ShoppingCart, GitCompare } from "lucide-react";

export const CompareModal: React.FC = () => {
  const {
    compareList,
    compareOpen,
    setCompareOpen,
    toggleCompare,
    addToCart,
    openContact,
    language,
  } = useStore();

  const t = TRANSLATIONS[language];
  const currencySymbol = language === "hi" ? "₹" : "$";

  if (!compareOpen) return null;

  // Compile all unique spec keys from compared items
  const allSpecKeys = Array.from(
    new Set(compareList.flatMap((item) => Object.keys(item.specifications || {})))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setCompareOpen(false)}
      />

      <div className="relative w-full max-w-4xl bg-white border border-black/10 rounded-lg shadow-2xl p-6 z-10 overflow-x-auto max-h-[90vh] scrollbar-thin text-foreground animate-scale-up">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <GitCompare className="h-5 w-5 text-accent" />
            <h2 className="font-orbitron text-lg font-bold text-foreground tracking-widest uppercase">
              {t.compareTitle}
            </h2>
          </div>
          <button
            onClick={() => setCompareOpen(false)}
            className="p-1 rounded-full hover:bg-black/5 text-foreground/60 hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {compareList.length === 0 ? (
          <div className="text-center py-16 text-foreground/45 space-y-3">
            <GitCompare className="h-12 w-12 mx-auto text-foreground/10" />
            <p className="text-sm">{language === "hi" ? "तुलना के लिए कोई उत्पाद नहीं चुना गया।" : "No products added for comparison."}</p>
            <button
              onClick={() => setCompareOpen(false)}
              className="text-xs text-accent font-semibold hover:underline cursor-pointer"
            >
              {language === "hi" ? "बंद करें और उत्पाद जोड़ें" : "Close and Add Products"}
            </button>
          </div>
        ) : (
          <div className="min-w-[600px] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs text-foreground/80">
              <thead>
                <tr className="border-b border-black/10">
                  <th className="py-4 w-1/4 font-orbitron text-accent/80 tracking-wider">
                    {language === "hi" ? "विशिष्टता कुंजी" : "SPECIFICATION"}
                  </th>
                  {compareList.map((product) => (
                    <th key={product.id} className="py-4 px-4 w-1/4 relative align-top">
                      <button
                        onClick={() => toggleCompare(product)}
                        className="absolute top-2 right-2 text-foreground/40 hover:text-red-500 p-1 cursor-pointer"
                        title={language === "hi" ? "तुलना से हटाएं" : "Remove from comparison"}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <div className="space-y-2">
                        <div className="h-20 bg-black/5 rounded border border-black/5 flex items-center justify-center overflow-hidden mb-3">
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
                        <h3 className="font-bold text-foreground uppercase tracking-wider text-sm">
                          {product.name}
                        </h3>
                        {product.isContactOnly ? (
                          <p className="text-accent font-bold font-orbitron uppercase text-[11px] tracking-wider">
                            {language === "hi" ? "कीमत के लिए संपर्क करें" : "Contact for Price"}
                          </p>
                        ) : (
                          <p className="text-accent font-mono text-sm">{currencySymbol}{product.price.toLocaleString()}</p>
                        )}
                      </div>
                    </th>
                  ))}
                  {/* Fill empty comparison columns */}
                  {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                    <th key={idx} className="py-4 px-4 w-1/4 text-center align-middle text-foreground/10 italic">
                      {t.compareEmptySlot}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Rating */}
                <tr className="border-b border-black/5 hover:bg-black/[0.01]">
                  <td className="py-3 font-semibold text-foreground/60">{language === "hi" ? "रेटिंग" : "RATING"}</td>
                  {compareList.map((product) => (
                    <td key={product.id} className="py-3 px-4 font-mono font-bold text-accent">
                      {product.rating} / 5.0
                    </td>
                  ))}
                  {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                    <td key={idx} className="py-3 px-4" />
                  ))}
                </tr>

                {/* Category */}
                <tr className="border-b border-black/5 hover:bg-black/[0.01]">
                  <td className="py-3 font-semibold text-foreground/60">{language === "hi" ? "श्रेणी" : "CATEGORY"}</td>
                  {compareList.map((product) => (
                    <td key={product.id} className="py-3 px-4 text-foreground/80">
                      {t.categories[product.category as keyof typeof t.categories] || product.category}
                    </td>
                  ))}
                  {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                    <td key={idx} className="py-3 px-4" />
                  ))}
                </tr>

                {/* Features */}
                <tr className="border-b border-black/5 hover:bg-black/[0.01]">
                  <td className="py-3 font-semibold text-foreground/60">{language === "hi" ? "मुख्य विशेषताएं" : "KEY FEATURES"}</td>
                  {compareList.map((product) => (
                    <td key={product.id} className="py-3 px-4 align-top">
                      <ul className="list-disc list-inside space-y-1 text-foreground/70">
                        {product.features.map((feat, i) => (
                          <li key={i}>{feat}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                  {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                    <td key={idx} className="py-3 px-4" />
                  ))}
                </tr>

                {/* Render compiled hardware specs */}
                {allSpecKeys.map((key) => (
                  <tr key={key} className="border-b border-black/5 hover:bg-black/[0.01]">
                    <td className="py-3 font-semibold text-foreground/60 uppercase">{key}</td>
                    {compareList.map((product) => (
                      <td key={product.id} className="py-3 px-4 text-foreground/70">
                        {product.specifications[key] || "—"}
                      </td>
                    ))}
                    {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                      <td key={idx} className="py-3 px-4" />
                    ))}
                  </tr>
                ))}

                {/* Add to Cart Actions */}
                <tr>
                  <td className="py-4" />
                  {compareList.map((product) => (
                    <td key={product.id} className="py-4 px-4">
                      {product.isContactOnly ? (
                        <button
                          onClick={() => {
                            setCompareOpen(false);
                            openContact(product);
                          }}
                          className="w-full py-2 bg-accent text-white font-orbitron font-bold text-[10px] tracking-widest rounded hover:bg-foreground hover:shadow-[0_0_10px_rgba(0,119,255,0.2)] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {language === "hi" ? "संपर्क करें" : "CONTACT ME"}
                        </button>
                      ) : (
                        <button
                          onClick={() => addToCart(product)}
                          className="w-full py-2 bg-accent text-white font-orbitron font-bold text-[10px] tracking-wider rounded hover:bg-foreground hover:shadow-[0_0_10px_rgba(0,119,255,0.2)] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          {language === "hi" ? "कार्ट में जोड़ें" : "ADD TO CART"}
                        </button>
                      )}
                    </td>
                  ))}
                  {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                    <td key={idx} className="py-4 px-4" />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompareModal;
