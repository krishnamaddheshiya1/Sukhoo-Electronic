"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { TRANSLATIONS } from "../context/translations";
import { X, Trash2, Plus, Minus, ShoppingBag, CreditCard, ShieldCheck, CheckCircle2 } from "lucide-react";

export const Cart: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    language
  } = useStore();

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  // Checkout modal state
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Shipping/Payment, 2: Complete
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    cardNum: "",
    cardExpiry: "",
    cardCvc: "",
  });
  const [orderNumber, setOrderNumber] = useState(0);

  const t = TRANSLATIONS[language];

  if (!cartOpen) return null;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "SUKKHOO2035") {
      setDiscountPercent(15);
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError(language === "hi" ? "अमान्य कोड" : "INVALID CODE");
      setPromoApplied(false);
    }
  };

  // Calculations
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const deliveryFee = subtotal > 1000 || subtotal === 0 ? 0 : 49;
  const total = subtotal - discountAmount + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderNumber(Math.floor(Math.random() * 89999 + 10000));
    setCheckoutStep(2);
  };

  const handleFinishPurchase = () => {
    clearCart();
    setCheckoutOpen(false);
    setCheckoutStep(1);
    setCartOpen(false);
  };

  const currencySymbol = language === "hi" ? "₹" : "$";

  return (
    <>
      {/* Sliding Cart Drawer Overlay */}
      <div className="fixed inset-0 z-50 flex justify-end">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        />
        <div className="relative w-full max-w-md h-full bg-[#f9f9fb] border-l border-black/5 flex flex-col p-6 shadow-2xl animate-slide-left z-10 text-foreground">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-accent" />
              <h2 className="font-orbitron text-lg font-bold text-foreground tracking-wider uppercase">
                {t.cartTitle}
              </h2>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="p-1 rounded-full hover:bg-black/5 text-foreground/60 hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items list */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-foreground/40 gap-3">
                <ShoppingBag className="h-12 w-12 text-foreground/10" />
                <p className="text-sm">{t.cartEmpty}</p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-2 text-xs text-accent font-semibold hover:underline"
                >
                  {language === "hi" ? "खरीदारी शुरू करें" : "Start Shopping"}
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}`}
                  className="p-3 rounded border border-black/5 bg-black/[0.01] flex gap-3 relative"
                >
                  <div className="h-16 w-16 bg-black/5 rounded border border-black/5 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <div className="h-10 w-10 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center text-[10px] text-accent font-bold">
                      {item.product.modelType.substring(0, 3).toUpperCase()}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-foreground text-xs font-bold uppercase tracking-wider">
                        {item.product.name}
                      </h3>
                      <p className="text-[10px] text-accent font-semibold mt-0.5">
                        {language === "hi" ? "रंग: " : "Color: "}{item.selectedColor}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-black/10 bg-black/5 rounded h-6">
                        <button
                          onClick={() =>
                            updateCartQuantity(item.product.id, item.selectedColor, item.quantity - 1)
                          }
                          className="px-1.5 text-foreground/60 hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs text-foreground min-w-4 text-center font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateCartQuantity(item.product.id, item.selectedColor, item.quantity + 1)
                          }
                          className="px-1.5 text-foreground/60 hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-foreground text-xs font-bold font-mono">
                        {currencySymbol}{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                    className="absolute top-2 right-2 text-foreground/40 hover:text-red-600 p-1 rounded transition-colors duration-200"
                    title={language === "hi" ? "हटाएं" : "Remove item"}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Summary / Subtotal */}
          {cart.length > 0 && (
            <div className="border-t border-black/5 pt-4 mt-4 space-y-4">
              {/* Promo Code input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={language === "hi" ? "प्रोमो: SUKKHOO2035" : "PROMO: SUKKHOO2035"}
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-black/5 border border-black/10 rounded px-3 py-1.5 text-xs text-foreground placeholder-foreground/30 focus:border-accent outline-none font-mono"
                />
                <button
                  onClick={handleApplyPromo}
                  className="px-4 py-1.5 bg-foreground text-white font-bold text-xs rounded hover:bg-accent hover:text-white transition-all duration-200 cursor-pointer"
                >
                  {language === "hi" ? "लागू करें" : "APPLY"}
                </button>
              </div>

              {promoApplied && (
                <p className="text-[10px] text-green-600 font-semibold tracking-wider font-mono">
                  {language === "hi" ? "प्रोमो लागू: 15% छूट स्वीकृत" : "PROMO APPLIED: 15% OFF SUITE DISCOUNT"}
                </p>
              )}
              {promoError && (
                <p className="text-[10px] text-red-600 font-semibold tracking-wider font-mono">
                  {language === "hi" ? "त्रुटि: " : "ERROR: "}{promoError}
                </p>
              )}

              {/* Fee calculations */}
              <div className="space-y-1.5 text-xs text-foreground/70">
                <div className="flex justify-between">
                  <span>{language === "hi" ? "कुल मूल्य" : "Subtotal"}</span>
                  <span className="font-mono text-foreground font-semibold">{currencySymbol}{subtotal.toLocaleString()}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>{language === "hi" ? "छूट (15%)" : "Discount (15%)"}</span>
                    <span className="font-mono">-{currencySymbol}{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{language === "hi" ? "एक्सप्रेस डिलीवरी" : "Hyper-Delivery Express"}</span>
                  <span className="font-mono text-foreground font-semibold">
                    {deliveryFee === 0 ? (language === "hi" ? "मुफ़्त" : "FREE") : `${currencySymbol}${deliveryFee}`}
                  </span>
                </div>
                <div className="border-t border-black/5 my-2" />
                <div className="flex justify-between text-sm font-bold text-foreground">
                  <span>{language === "hi" ? "कुल देय राशि" : "Total Due"}</span>
                  <span className="font-orbitron text-accent text-glow">
                    {currencySymbol}{total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full py-3 bg-accent text-white hover:bg-foreground border border-accent/20 rounded font-orbitron font-bold text-xs tracking-wider flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,119,255,0.2)] transition-all duration-300 cursor-pointer"
              >
                <CreditCard className="h-4 w-4" />
                {language === "hi" ? "सुरक्षित भुगतान" : "SECURE CHECKOUT"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setCheckoutOpen(false)}
          />

          <div className="relative w-full max-w-lg bg-white border border-black/10 rounded-lg p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto scrollbar-thin text-foreground animate-scale-up">
            {checkoutStep === 1 ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                <div className="flex justify-between items-center border-b border-black/5 pb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                    <h3 className="font-orbitron text-lg font-bold text-foreground tracking-widest uppercase">
                      {language === "hi" ? "सुरक्षित भुगतान गेटवे" : "QUANTUM PAYMENT GATEWAY"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="text-foreground/40 hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Shipping Details */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] text-accent font-orbitron font-bold tracking-wider uppercase">
                      {language === "hi" ? "शिपिंग विवरण" : "Shipping Nexus Info"}
                    </h4>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-wider text-foreground/50 block font-semibold">
                        {language === "hi" ? "पूरा नाम" : "Full Name"}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground focus:border-accent outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-wider text-foreground/50 block font-semibold">
                        {language === "hi" ? "ईमेल पता" : "Email Address"}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground focus:border-accent outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-wider text-foreground/50 block font-semibold">
                        {language === "hi" ? "डिलिवरी पता" : "Destination Coordinates / Address"}
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground focus:border-accent outline-none resize-none"
                      />
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] text-accent font-orbitron font-bold tracking-wider uppercase">
                      {language === "hi" ? "भुगतान कार्ड विवरण" : "Futuristic Payment Card"}
                    </h4>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-wider text-foreground/50 block font-semibold">
                        {language === "hi" ? "कार्ड नंबर" : "Quantum Card Number"}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        placeholder="4111 2222 3333 4444"
                        value={formData.cardNum}
                        onChange={(e) => setFormData({ ...formData, cardNum: e.target.value })}
                        className="w-full bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground focus:border-accent outline-none font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-wider text-foreground/50 block font-semibold">
                          {language === "hi" ? "समाप्ति तिथि" : "Expiry Code"}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          maxLength={5}
                          value={formData.cardExpiry}
                          onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                          className="w-full bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground focus:border-accent outline-none font-mono"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase tracking-wider text-foreground/50 block font-semibold">
                          {language === "hi" ? "सुरक्षा कुंजी (CVC)" : "Secure Key (CVC)"}
                        </label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          placeholder="***"
                          value={formData.cardCvc}
                          onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                          className="w-full bg-black/5 border border-black/10 rounded px-3 py-2 text-xs text-foreground focus:border-accent outline-none font-mono"
                        />
                      </div>
                    </div>
                    <div className="p-3 bg-accent/5 border border-accent/15 rounded flex items-start gap-2 mt-4 text-[10px] text-accent/90">
                      <ShieldCheck className="h-4 w-4 flex-shrink-0" />
                      <p>
                        {language === "hi" 
                          ? "आपके कार्ड विवरण को सुरक्षित नोड्स के माध्यम से एन्क्रिप्ट किया गया है।" 
                          : "Your details are encrypted through decentralized ledger protocol nodes."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/5 pt-4 flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-foreground/60 font-semibold">{language === "hi" ? "कुल भुगतान:" : "Final Checkout:"}</span>
                    <p className="font-orbitron font-bold text-sm text-accent">{currencySymbol}{total.toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(false)}
                      className="px-4 py-2 border border-black/10 rounded text-xs text-foreground hover:bg-black/5 font-semibold cursor-pointer"
                    >
                      {language === "hi" ? "रद्द करें" : "Cancel"}
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-accent text-white font-orbitron font-bold text-xs rounded hover:bg-foreground transition-all duration-200 cursor-pointer"
                    >
                      {language === "hi" ? "भुगतान जमा करें" : "SUBMIT ENCRYPTED PAYMENT"}
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="text-center py-8 space-y-6 flex flex-col items-center justify-center">
                <CheckCircle2 className="h-16 w-16 text-accent animate-bounce shadow-[0_0_30px_rgba(0,119,255,0.2)] rounded-full bg-white" />
                
                <div className="space-y-2">
                  <h3 className="font-orbitron text-2xl font-black text-foreground tracking-widest uppercase">
                    {language === "hi" ? "लेनदेन स्वीकृत" : "TRANSACTION AUTHORIZED"}
                  </h3>
                  <p className="text-xs text-foreground/60 max-w-sm mx-auto">
                    {language === "hi" ? (
                      <>आपके ऑर्डर के लिए धन्यवाद, <span className="text-foreground font-bold">{formData.name}</span>। आपका ऑर्डर नंबर <span className="text-accent font-semibold font-mono">#EV-2035-{orderNumber}</span> है और शिपमेंट जारी कर दिया गया है।</>
                    ) : (
                      <>Thank you for your order, <span className="text-foreground font-bold">{formData.name}</span>. Your order <span className="text-accent font-semibold font-mono">#EV-2035-{orderNumber}</span> has been submitted to hyper-express dispatch nodes.</>
                    )}
                  </p>
                </div>

                <div className="p-4 border border-black/5 bg-black/[0.01] rounded max-w-xs w-full text-left text-xs space-y-1.5">
                  <p className="text-[10px] text-foreground/40 uppercase font-orbitron font-semibold">
                    {language === "hi" ? "शिपिंग पता" : "SHIPPING COORDINATES"}
                  </p>
                  <p className="text-foreground font-semibold">{formData.address}</p>
                  <div className="border-t border-black/5 my-2" />
                  <p className="text-[10px] text-foreground/40 uppercase font-orbitron font-semibold">
                    {language === "hi" ? "अनुमानित डिलीवरी" : "ESTIMATED DELIVERY"}
                  </p>
                  <p className="text-accent font-bold">
                    {language === "hi" ? "त्वरित एक्सप्रेस (30 मिनट के भीतर)" : "Instant Hyper-Drone (within 30 minutes)"}
                  </p>
                </div>

                <button
                  onClick={handleFinishPurchase}
                  className="px-8 py-3 bg-foreground text-white font-orbitron font-bold text-xs tracking-wider rounded hover:bg-accent hover:shadow-[0_0_20px_rgba(0,119,255,0.2)] transition-all duration-300 cursor-pointer"
                >
                  {language === "hi" ? "शोरूम पर वापस जाएं" : "RETURN TO SHOWROOM"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
