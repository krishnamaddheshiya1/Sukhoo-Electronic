"use client";

import React, { useState } from "react";
import { useStore, Product } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, GitCompare, Search, ArrowUpDown } from "lucide-react";

export const FeaturedProducts: React.FC = () => {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addToCart,
    toggleWishlist,
    toggleCompare,
    wishlist,
    compareList,
    openContact,
    language,
  } = useStore();

  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");
  const t = TRANSLATIONS[language];

  // Filtering products
  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sorting
  if (sortBy === "price-asc") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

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
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const categoryDisplayName = selectedCategory === "All"
    ? (language === "hi" ? "सभी नोड्स" : "All Nodes")
    : (t.categories[selectedCategory as keyof typeof t.categories] || selectedCategory);

  return (
    <section id="products" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-accent/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] text-accent tracking-[0.3em] font-orbitron font-bold uppercase block mb-3">
            {language === "hi" ? "डिजिटल शोरूम" : "Digital Showroom"}
          </span>
          <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-foreground tracking-widest text-glow-white uppercase">
            {t.featuredLabel}
          </h2>
          <p className="mt-4 text-xs text-foreground/60 max-w-xl mx-auto leading-relaxed">
            {language === "hi" 
              ? "प्रीमियम तकनीकी गैजेट्स को कॉन्फ़िगर करें। उत्पादों को अपनी कार्ट में आसानी से जोड़ें या विभिन्न उत्पादों की तुलना करें।" 
              : "Configure premium technological gadgets. Seamlessly add items to your payload queue or compare different products."}
          </p>
        </div>

        {/* Filter / Sort Control Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-y border-black/5 py-4 mb-10 text-xs">
          
          {/* Active node counts */}
          <div className="text-foreground/70 tracking-wider font-semibold uppercase">
            {language === "hi" ? "दिखाया जा रहा है" : "SHOWING"}{" "}
            <span className="text-accent font-bold">{filteredProducts.length}</span>{" "}
            {language === "hi" ? "गैजेट नोड्स" : "GADGET NODES"}
            {selectedCategory !== "All" && (
              <>
                {" "}{language === "hi" ? "श्रेणी" : "IN"}{" "}
                <span className="text-foreground font-bold uppercase">{categoryDisplayName}</span>
              </>
            )}
          </div>

          {/* Quick search input */}
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-end">
            <div className="relative flex items-center h-10 px-3 rounded border border-black/10 bg-black/5 w-full md:w-64">
              <Search className="h-4 w-4 text-foreground/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === "hi" ? "गैजेट्स कैटलॉग खोजें..." : "Search gadgets catalog..."}
                className="bg-transparent border-none outline-none text-xs text-foreground placeholder-foreground/30 ml-2 w-full"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center h-10 px-3 rounded border border-black/10 bg-black/5 w-full md:w-auto">
              <ArrowUpDown className="h-4 w-4 text-foreground/50 mr-2" />
              <select
                value={sortBy}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value as "default" | "price-asc" | "price-desc" | "rating")}
                className="bg-transparent border-none outline-none text-xs text-foreground/80 hover:text-foreground cursor-pointer pr-6 font-semibold"
              >
                <option value="default" className="bg-white text-foreground">{language === "hi" ? "डिफ़ॉल्ट सॉर्टिंग" : "Default Sorting"}</option>
                <option value="price-asc" className="bg-white text-foreground">{language === "hi" ? "मूल्य: कम से उच्च" : "Price: Low to High"}</option>
                <option value="price-desc" className="bg-white text-foreground">{language === "hi" ? "मूल्य: उच्च से कम" : "Price: High to Low"}</option>
                <option value="rating" className="bg-white text-foreground">{language === "hi" ? "शीर्ष रेटेड" : "Top Rated"}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-foreground/45 space-y-3 border border-black/5 rounded-lg bg-black/[0.01]">
            <Search className="h-12 w-12 mx-auto text-foreground/20" />
            <p className="text-sm">{language === "hi" ? "आपकी खोज के अनुकूल कोई उत्पाद नहीं मिला।" : "No electronic nodes matched your query."}</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-xs text-accent font-semibold hover:underline"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <motion.div
            key={`${selectedCategory}-${searchQuery}-${sortBy}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.some((item) => item.id === product.id);
              const isComparing = compareList.some((item) => item.id === product.id);

              return (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  className="glass border border-black/5 hover:border-accent/30 rounded-xl overflow-hidden relative group hover:shadow-[0_8px_24px_rgba(0,119,255,0.05)] transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Holographic scanner top overlay */}
                  <div className="hologram-scan absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />

                  {/* Card Image Display */}
                  <div className="p-6 h-[200px] border-b border-black/5 bg-black/[0.01] flex items-center justify-center relative overflow-hidden flex-shrink-0">
                    {/* Discount Badge */}
                    {product.discount && (
                      <span className="absolute top-4 left-4 px-2 py-0.5 border border-accent/30 bg-accent/10 text-accent font-orbitron font-bold text-[9px] tracking-wider rounded">
                        {product.discount}
                      </span>
                    )}

                    {product.image && product.image !== "/electronics.png" ? (
                      <div className="h-[140px] w-[140px] relative group-hover:scale-110 transition-transform duration-500 ease-out flex items-center justify-center">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
                        />
                      </div>
                    ) : (
                      /* Procedural 3D Geometry Graphic Representation */
                      <div className="h-28 w-28 rounded-full bg-accent/5 border border-accent/10 flex items-center justify-center relative group-hover:scale-110 transition-transform duration-500 ease-out glow-blue">
                        <div className="h-16 w-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-orbitron text-accent text-sm font-black tracking-widest text-glow">
                          {product.modelType.substring(0, 3).toUpperCase()}
                        </div>
                        
                        {/* Ambient floating ring around image representing particle hover */}
                        <div className="absolute inset-0 rounded-full border border-black/5 border-dashed animate-spin-slow opacity-40" />
                      </div>
                    )}
                  </div>

                  {/* Product Details info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[9px] text-accent/80 font-orbitron font-bold tracking-wider uppercase block">
                        {t.categories[product.category as keyof typeof t.categories] || product.category}
                      </span>
                      <h3 className="font-orbitron font-extrabold text-foreground text-sm tracking-wider uppercase group-hover:text-accent transition-colors duration-200">
                        {product.name}
                      </h3>
                      
                      {/* Features List */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {product.features.slice(0, 2).map((feat, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.5 bg-black/5 border border-black/5 rounded text-[9px] text-foreground/50"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-baseline mt-4 border-t border-black/5 pt-3">
                      {product.isContactOnly ? (
                        <span className="text-xs font-orbitron font-bold text-accent uppercase tracking-widest text-glow">
                          {language === "hi" ? "पूछताछ के लिए संपर्क करें" : "Contact for Price"}
                        </span>
                      ) : (
                        <span className="text-lg font-orbitron font-black text-foreground group-hover:text-accent transition-colors duration-200">
                          ₹{product.price.toLocaleString()}
                        </span>
                      )}
                      <span className="text-[10px] text-foreground/60 font-semibold flex items-center gap-1">
                        <span className="text-amber-500">★</span>
                        {product.rating}
                      </span>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="p-4 bg-black/[0.01] border-t border-black/5 flex gap-2">
                    {product.isContactOnly ? (
                      <>
                        <button
                          onClick={() => openContact(product)}
                          className="flex-1 h-9 bg-accent text-white hover:bg-foreground font-orbitron font-bold text-[10px] tracking-widest rounded flex items-center justify-center gap-1.5 transition-all duration-300"
                        >
                          {language === "hi" ? "संपर्क करें" : "CONTACT ME"}
                        </button>

                        {/* Wishlist toggle */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`h-9 w-9 border rounded flex items-center justify-center transition-colors duration-300 ${
                            isWishlisted
                              ? "border-red-500/30 text-red-500 bg-red-500/5"
                              : "border-black/10 text-foreground/70 hover:border-red-500 hover:text-red-500"
                          }`}
                          title={language === "hi" ? "विशलिस्ट में जोड़ें/हटाएं" : "Toggle Wishlist"}
                        >
                          <Heart className="h-3.5 w-3.5 fill-current" />
                        </button>

                        {/* Compare matrix toggle */}
                        <button
                          onClick={() => toggleCompare(product)}
                          className={`h-9 w-9 border rounded flex items-center justify-center transition-colors duration-300 ${
                            isComparing
                              ? "border-accent/40 text-accent bg-accent/5"
                              : "border-black/10 text-foreground/70 hover:border-accent hover:text-accent"
                          }`}
                          title={language === "hi" ? "तुलना सूची में जोड़ें" : "Add to Compare Matrix"}
                        >
                          <GitCompare className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        {/* Add to Cart button */}
                        <button
                          onClick={() => addToCart(product, 1)}
                          className="flex-1 h-9 bg-accent text-white hover:bg-foreground font-orbitron font-bold text-[10px] tracking-wider rounded flex items-center justify-center gap-1.5 transition-all duration-300"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          {language === "hi" ? "कार्ट में जोड़ें" : "ADD TO CART"}
                        </button>

                        {/* Wishlist toggle */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`h-9 w-9 border rounded flex items-center justify-center transition-colors duration-300 ${
                            isWishlisted
                              ? "border-red-500/30 text-red-500 bg-red-500/5"
                              : "border-black/10 text-foreground/70 hover:border-red-500 hover:text-red-500"
                          }`}
                          title={language === "hi" ? "विशलिस्ट में जोड़ें/हटाएं" : "Toggle Wishlist"}
                        >
                          <Heart className="h-3.5 w-3.5 fill-current" />
                        </button>

                        {/* Compare matrix toggle */}
                        <button
                          onClick={() => toggleCompare(product)}
                          className={`h-9 w-9 border rounded flex items-center justify-center transition-colors duration-300 ${
                            isComparing
                              ? "border-accent/40 text-accent bg-accent/5"
                              : "border-black/10 text-foreground/70 hover:border-accent hover:text-accent"
                          }`}
                          title={language === "hi" ? "तुलना सूची में जोड़ें" : "Add to Compare Matrix"}
                        >
                          <GitCompare className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default FeaturedProducts;
