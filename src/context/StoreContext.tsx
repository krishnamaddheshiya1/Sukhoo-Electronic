"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCT_TRANSLATIONS } from "./translations";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  features: string[];
  discount?: string;
  image: string;
  modelType: "phone" | "headphone" | "watch" | "laptop" | "console" | "camera";
  colors: { name: string; hex: string }[];
  description: string;
  specifications: Record<string, string>;
  isContactOnly?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  compareList: Product[];
  searchQuery: string;
  selectedCategory: string;
  priceRange: [number, number];
  cartOpen: boolean;
  wishlistOpen: boolean;
  compareOpen: boolean;
  contactOpen: boolean;
  contactProduct: Product | null;
  language: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateCartQuantity: (productId: string, color: string, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  toggleCompare: (product: Product) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setContactOpen: (open: boolean) => void;
  openContact: (product: Product) => void;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "fan-toofan",
    name: "Toofan Farrata Fan",
    category: "Home Appliances",
    price: 0,
    rating: 4.8,
    features: ["High Speed Wind Blast", "Heavy Duty Motor", "Sturdy Base"],
    discount: "Best Choice",
    image: "/fan-toofan.jpg",
    modelType: "watch",
    colors: [
      { name: "Crimson Pink & White", hex: "#E91E63" }
    ],
    description: "High-speed pedestal fan with powerful air delivery and elegant heavy-duty structure.",
    specifications: {
      "Type": "Pedestal Fan",
      "Speed": "2800 RPM",
      "Blades": "3 Leaf High Efficiency",
      "Sweep": "450mm"
    },
    isContactOnly: true
  },
  {
    id: "flashlight-coba",
    name: "COBA USB LED Flashlight",
    category: "Tools & Lighting",
    price: 0,
    rating: 4.9,
    features: ["1000M Extreme Beam", "USB Rechargeable", "Tactical Case"],
    discount: "Premium Edition",
    image: "/flashlight-coba.jpg",
    modelType: "phone",
    colors: [
      { name: "Stealth Silver", hex: "#8A95A5" }
    ],
    description: "High-intensity tactical USB rechargeable LED flashlight with premium impact-resistant carrying case.",
    specifications: {
      "Range": "Up to 1000m",
      "Charging": "USB Type-C Fast Charge",
      "Battery": "High-Capacity Li-ion",
      "Shell": "Aircraft-Grade Aluminum"
    },
    isContactOnly: true
  },
  {
    id: "light-emergency",
    name: "24Energy EN-77 Emergency Light",
    category: "Tools & Lighting",
    price: 0,
    rating: 4.7,
    features: ["20 Bright SMD LEDs", "SMD Tube Design", "Dual Charging Option"],
    discount: "Highly Reliable",
    image: "/light-emergency.jpg",
    modelType: "watch",
    colors: [
      { name: "Arctic Green", hex: "#4CAF50" }
    ],
    description: "Bright and efficient emergency light tube with long-lasting battery backup and robust carrying handle.",
    specifications: {
      "LEDs": "20 Bright SMD + Tube",
      "Backup Time": "Up to 8 Hours",
      "Battery": "Built-in Rechargeable",
      "Model": "EN-77"
    },
    isContactOnly: true
  },
  {
    id: "pliers-pye",
    name: "PYE 908 Combination Pliers",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.8,
    features: ["Drop Forged Steel", "High Leverage Joint", "Comfort Grip Handles"],
    discount: "Professional Grade",
    image: "/pliers-pye.jpg",
    modelType: "watch",
    colors: [
      { name: "Electric Blue Grip", hex: "#2196F3" }
    ],
    description: "Heavy duty combination pliers designed for precision cutting, gripping, and bending operations.",
    specifications: {
      "Model": "908 PYE CRV",
      "Material": "Chrome Vanadium Steel",
      "Length": "200mm (8 inches)",
      "Standards": "ISO 9001 Certified"
    },
    isContactOnly: true
  },
  {
    id: "bulb-miya",
    name: "Miya 9W Inverter LED Bulb",
    category: "Tools & Lighting",
    price: 0,
    rating: 4.8,
    features: ["Power Backup System", "Energy Saving 9W", "12 Months Warranty"],
    discount: "Smart Power",
    image: "/bulb-miya.jpg",
    modelType: "watch",
    colors: [
      { name: "Arctic White", hex: "#FFFFFF" }
    ],
    description: "Smart emergency backup inverter LED bulb that keeps glowing even during power outages.",
    specifications: {
      "Power": "9 Watts",
      "Base Type": "B22",
      "Color Temp": "6500K Cool Day Light",
      "Lumen Output": "900 lm"
    },
    isContactOnly: true
  },
  {
    id: "amplifier-eskot",
    name: "ESKOT ESK-6006 Karaoke Amplifier",
    category: "Audio",
    price: 0,
    rating: 4.8,
    features: ["Bluetooth & USB Playback", "Dual Karaoke Mic Inputs", "Bass, Treble & Echo Knobs", "AC 220V / DC 12V Dual Input"],
    discount: "New Arrival",
    image: "/amplifier-eskot.jpg",
    modelType: "laptop",
    colors: [
      { name: "Midnight Black", hex: "#121212" }
    ],
    description: "Premium ESKOT stereo audio amplifier featuring Bluetooth connectivity, USB/TF inputs, dual microphone jacks for karaoke, and independent bass/treble tuning.",
    specifications: {
      "Model": "ESK-6006",
      "Input Voltage": "220V AC / 12V DC",
      "Connectivity": "Bluetooth, USB, SD/TF, AUX",
      "Mic Inputs": "Dual 6.35mm Jacks"
    },
    isContactOnly: true
  },
  {
    id: "speaker-neuton",
    name: "Neuton Pro Jackky RGB Bluetooth Speaker",
    category: "Audio",
    price: 0,
    rating: 4.9,
    features: ["Vibrant RGB Light Wave", "Heavy Bass & Clear Vocals", "2200mAh Built-in Battery", "Dual-Pairing (TWS) Surround"],
    discount: "Premium Sound",
    image: "/speaker-neuton.jpg",
    modelType: "headphone",
    colors: [
      { name: "RGB Wave Black", hex: "#1a1a1a" }
    ],
    description: "Vibrant and powerful wireless speaker featuring animated multi-color RGB lighting, rich bass, and long-lasting playtime.",
    specifications: {
      "Model": "Jackky",
      "Battery": "2200mAh Li-ion",
      "Playtime": "Up to 8 Hours",
      "Features": "RGB Lighting, Heavy Bass, TWS Support"
    },
    isContactOnly: true
  },
  {
    id: "flashlight-smallsun",
    name: "Small Sun USB Rechargeable Flashlight",
    category: "Tools & Lighting",
    price: 0,
    rating: 4.7,
    features: ["High-Power XPE+COB LED", "USB Rechargeable", "Tactical Hard Case", "Waterproof & Shockproof"],
    discount: "Must-Have Tool",
    image: "/flashlight-smallsun.jpg",
    modelType: "phone",
    colors: [
      { name: "Military Green Case", hex: "#4C5B3E" }
    ],
    description: "Ultra-bright compact tactical flashlight with side COB worklight, built-in rechargeable battery, and high-durability green protective carrying case.",
    specifications: {
      "LED Type": "XPE + COB Side Light",
      "Charging": "Micro-USB",
      "Body Material": "Anodized Aluminum",
      "Protection": "Waterproof, Explosion-proof"
    },
    isContactOnly: true
  },
  {
    id: "battery-hiwatt",
    name: "HIW Hi-Watt 9V Heavy Duty Battery",
    category: "Accessories",
    price: 0,
    rating: 4.6,
    features: ["6F22 9V Transistor Type", "Leak-Proof Outer Jacket", "General Purpose Reliability", "Super Heavy Duty Power"],
    discount: "Value Pack",
    image: "/battery-hiwatt.jpg",
    modelType: "watch",
    colors: [
      { name: "Hi-Watt Blue/Red", hex: "#c21807" }
    ],
    description: "Reliable 9V carbon-zinc block battery designed for transistor radios, multimeters, smoke alarms, and various electronics toys.",
    specifications: {
      "Model": "6F22 9V",
      "Voltage": "9 Volts",
      "Chemistry": "Zinc Carbon (Heavy Duty)",
      "Application": "Transistor Radios, Testers, Toys"
    },
    isContactOnly: true
  },
  {
    id: "lamp-osring",
    name: "Osring S-981 LED Table Lamp",
    category: "Tools & Lighting",
    price: 0,
    rating: 4.9,
    features: ["Multi-Functional Mobile Holder", "Touch Dimmer Control", "4 In 1 Light Modes", "Built-in Rechargeable Battery"],
    discount: "Highly Versatile",
    image: "/lamp-osring.jpg",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "Osring S-981 multi-functional LED table lamp featuring a flexible neck and a built-in mobile holder. Touch control with 4 light configurations.",
    specifications: {
      "Model": "Osring S-981",
      "Type": "LED Table Lamp",
      "Charging": "USB Micro Charge",
      "Battery Life": "Up to 12 Hours",
      "Light Modes": "White, Warm White, Mixed"
    },
    isContactOnly: true
  },
  {
    id: "speaker-alpine",
    name: "Alpine 120W Car Speaker",
    category: "Audio",
    price: 0,
    rating: 4.8,
    features: ["120W Peak Power", "4 Ohm Impedance", "Crystal Clear Audio", "Steel Basket Build"],
    discount: "Powerful Audio",
    image: "/speaker-alpine.jpg",
    modelType: "headphone",
    colors: [
      { name: "Metallic Black & Blue", hex: "#1A2E40" }
    ],
    description: "High-quality Alpine car audio speaker delivering crystal clear and sharp sound. Heavy-duty construction with 120W peak power handling.",
    specifications: {
      "Max Power": "120W Max",
      "Impedance": "4 Ohms",
      "Sound Output": "Crystal Clear & Sharp",
      "Brand": "Alpine"
    },
    isContactOnly: true
  },
  {
    id: "fan-fortuner",
    name: "Fortuner Ceiling Fan",
    category: "Home Appliances",
    price: 0,
    rating: 4.8,
    features: ["1200mm (48\") Sweep Size", "High Air Delivery", "Energy Efficient Motor", "Low Noise Operation"],
    discount: "Breezy Choice",
    image: "/fan-fortuner.jpg",
    modelType: "watch",
    colors: [
      { name: "Steel Grey", hex: "#7E858A" }
    ],
    description: "Fortuner 1200mm (48 inch) premium high-speed ceiling fan. High air delivery with energy-efficient motor and low noise operation.",
    specifications: {
      "Sweep Size": "1200mm (48\")",
      "Power Input": "75W",
      "Speed": "380 RPM",
      "Air Delivery": "230 CMM",
      "Warranty": "2 Years"
    },
    isContactOnly: true
  },
  {
    id: "stabilizer-rotary",
    name: "5 KVA Rotary Voltage Stabilizer",
    category: "Home Appliances",
    price: 0,
    rating: 4.9,
    features: ["5 KVA High Capacity", "Rotary Technology Control", "Over & Under Voltage Protection", "Multiple Socket Output"],
    discount: "Autocut Safety",
    image: "/stabilizer-rotary.jpg",
    modelType: "laptop",
    colors: [
      { name: "Stealth Black", hex: "#111111" }
    ],
    description: "Heavy duty 5 KVA Rotary Type Automatic Voltage Stabilizer specially designed for DJ and high-power sound systems. Complete power protection.",
    specifications: {
      "Capacity": "5 KVA",
      "Application": "DJ & Sound Systems",
      "Protection": "Over & Under Voltage, Short Circuit",
      "Safety MCB": "Autocut Built-in",
      "Sockets": "Multiple Sockets with PEN Safety"
    },
    isContactOnly: true
  },
  {
    id: "hilex-ministrip",
    name: "Hilex HE PL 6616 Mini Strip",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.8,
    features: ["Universal Sockets", "Switch Light Indicator", "Built-in Fuse Safety", "Heavy Duty Cable"],
    discount: "Must-Have",
    image: "/hilex-ministrip.jpg",
    modelType: "watch",
    colors: [
      { name: "Teal Casing", hex: "#008080" }
    ],
    description: "Heavy-duty universal extension board strip with indicator switch, surge protector, and fuse.",
    specifications: {
      "Model": "HE PL 6616",
      "Current": "6 Amp",
      "Voltage": "220V AC",
      "Features": "Universal Sockets for All Purpose"
    },
    isContactOnly: true
  },
  {
    id: "skyplus-receiver",
    name: "Sky Plus+ Digital Satellite Receiver",
    category: "Accessories",
    price: 0,
    rating: 4.7,
    features: ["Free-to-Air (FTA) Channels", "Full Remote Control Included", "Dolby Digital Audio", "Easy Plug & Play Setup"],
    discount: "Best Seller",
    image: "/skyplus-receiver.jpg",
    modelType: "console",
    colors: [
      { name: "Midnight Black", hex: "#1A1A1A" }
    ],
    description: "High-definition free-to-air digital satellite receiver setup with HDMI/AV cables, power adapter, and fully featured remote control.",
    specifications: {
      "Model": "Sky Plus+ FTA",
      "Signal": "Digital Satellite DVB-S2",
      "Outputs": "HDMI, RCA AV, USB",
      "Remote": "Infrared Full Remote"
    },
    isContactOnly: true
  },
  {
    id: "alpine-convertor",
    name: "Alpine Solar AC-DC Convertor 200W",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.9,
    features: ["200 Watts Pure Output", "2 Port USB Charge Sockets", "Battery Level Indicators", "Overload & Short Circuit Protection"],
    discount: "Highly Efficient",
    image: "/alpine-convertor.jpg",
    modelType: "laptop",
    colors: [
      { name: "White Casing", hex: "#FFFFFF" }
    ],
    description: "Advanced 200 Watts Solar AC-DC battery converter featuring twin 5V USB output ports and LED battery state indicators.",
    specifications: {
      "Power": "200 Watts",
      "Input": "12V DC Battery",
      "USB Sockets": "2x Port DC 5.2V",
      "Safety": "Short Circuit & Overload Shutdown"
    },
    isContactOnly: true
  },
  {
    id: "panasonic-aa",
    name: "Panasonic AA Batteries Pack",
    category: "Accessories",
    price: 0,
    rating: 4.8,
    features: ["10-Pack Value Card", "Long Lasting Alkaline Cells", "Anti-Leak Technology", "Eco-Friendly Design"],
    discount: "Value Pack",
    image: "/panasonic-aa.jpg",
    modelType: "watch",
    colors: [
      { name: "Panasonic Blue", hex: "#0F2D6B" }
    ],
    description: "Panasonic heavy duty AA carbon zinc or alkaline batteries in a standard 10-piece blister card pack.",
    specifications: {
      "Size": "AA",
      "Voltage": "1.5 Volts",
      "Pack Count": "10 Cells",
      "Leak Resistance": "High Quality Seal"
    },
    isContactOnly: true
  },
  {
    id: "indane-regulator",
    name: "Hari Engineering Indane LPG Regulator",
    category: "Home Appliances",
    price: 0,
    rating: 4.9,
    features: ["IS:9573 Certified Quality", "Indane LPG Compatible", "Hari Engineering Durability", "Secure Lock Connection"],
    discount: "Safety Certified",
    image: "/indane-regulator.jpg",
    modelType: "watch",
    colors: [
      { name: "LPG Red", hex: "#D32F2F" }
    ],
    description: "Certified Hari Engineering LPG pressure regulator designed for standard Indane household cylinders to guarantee leak-proof safety.",
    specifications: {
      "Model": "Hari IS:9573",
      "Pressure": "300mm WC",
      "Compatibility": "Indane / Indian Oil Cylinders",
      "Standard": "ISI Mark Approved"
    },
    isContactOnly: true
  },
  {
    id: "stabilizer-lg",
    name: "LG 5 KVA Automatic Voltage Stabilizer",
    category: "Home Appliances",
    price: 0,
    rating: 4.8,
    features: ["5 KVA High Capacity", "Automatic Voltage Regulation", "Analog Voltage Meter Output", "Heavy Duty Power Control"],
    discount: "Safety Shield",
    image: "/stabilizer-lg.jpg",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "Premium LG 5 KVA automatic voltage stabilizer featuring a built-in MCB power switch and voltage meter for reliable voltage regulation.",
    specifications: {
      "Capacity": "5 KVA",
      "Type": "Automatic Voltage Stabilizer",
      "Brand": "LG",
      "Protection": "High & Low Voltage Cut-off",
      "Output Meter": "Analog Voltmeter"
    },
    isContactOnly: true
  },
  {
    id: "socket-raman",
    name: "RAMAN 5-Pin Wall Socket Outlet",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.8,
    features: ["5-Pin Multi Socket", "Premium White Gloss Finish", "Robust Terminal Quality", "Easy Wall Mount Installation"],
    discount: "Premium Finish",
    image: "/socket-raman.jpg",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "Premium RAMAN wall mount multi-socket combining standard 3-pin and 2-pin outlet support in a sleek, high-durability body.",
    specifications: {
      "Type": "Multi-Pin Wall Socket",
      "Brand": "RAMAN",
      "Material": "Polycarbonate Flame Retardant",
      "Supported Plugs": "3-Pin / 2-Pin universal compatibility"
    },
    isContactOnly: true
  },
  {
    id: "plugtop-anchor",
    name: "Anchor by Panasonic 3-Pin Plug Top",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.9,
    features: ["Heavy Duty Brass Pins", "Flame-Retardant Casing", "Enhanced Safety Standards", "Long Operational Life"],
    discount: "Enhanced Safety",
    image: "/plugtop-anchor.png",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "Anchor by Panasonic premium 3-pin plug top designed for maximum electrical safety and long durability.",
    specifications: {
      "Pins": "3-Pin Brass Pins",
      "Brand": "Anchor by Panasonic",
      "Application": "Household appliances and heavy loads",
      "Safety Certifications": "ISI Certified"
    },
    isContactOnly: true
  },
  {
    id: "fan-crompton",
    name: "Crompton Sea Saphira Ceiling Fan",
    category: "Home Appliances",
    price: 0,
    rating: 4.8,
    features: ["400 RPM High Speed", "Superbreeze Air Delivery", "Premium Silent Operation", "Elegant White Minimal Design"],
    discount: "Superbreeze",
    image: "/fan-crompton.png",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "Crompton Sea Saphira Superbreeze high-speed ceiling fan delivering optimal air circulation with a 400 RPM high-speed motor.",
    specifications: {
      "Speed": "400 RPM",
      "Model": "Sea Saphira",
      "Brand": "Crompton",
      "Blades": "3 Aerodynamic Blades",
      "Sweep": "1200mm"
    },
    isContactOnly: true
  },
  {
    id: "plugtop-rider",
    name: "Rider 2-Pin Plug Top",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.7,
    features: ["AC 250V 10A Capacity", "Sleek Compact White Body", "Brass Contact Pins", "Secure Screwed Construction"],
    discount: "10A Rating",
    image: "/plugtop-rider.jpg",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "Rider premium AC 250V 10A 2-pin plug top with robust brass contacts for high-reliability connections.",
    specifications: {
      "Pins": "2-Pin Solid Brass Pins",
      "Rating": "AC 250V / 10A",
      "Brand": "Rider",
      "Casing": "High Impact Polycarbonate"
    },
    isContactOnly: true
  },
  {
    id: "dccharger-43w",
    name: "43W Super Fast DC Charger",
    category: "Accessories",
    price: 0,
    rating: 4.8,
    features: ["43W Super Fast Charging", "Dual USB Ports (3.1A & 4.2A)", "Over Voltage Protection", "Over Heat Protection"],
    discount: "Dual USB",
    image: "/dccharger-43w.png",
    modelType: "phone",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "High-power 43W super fast battery-powered DC charger featuring dual USB output ports (3.1A and 4.2A) and robust safety alligator clips.",
    specifications: {
      "Power": "43W Max",
      "Output Ports": "Dual USB (3.1A & 4.2A)",
      "Input": "12V-24V DC Battery Input",
      "Safety": "Over Voltage & Over Heat Protection"
    },
    isContactOnly: true
  },
  {
    id: "dccharger-robotek",
    name: "Robotek GATI-DC 18W Charger",
    category: "Accessories",
    price: 0,
    rating: 4.8,
    features: ["18W Fast Charging", "Battery Clamp Connection", "Over Voltage Protection", "Compact Sturdy Casing"],
    discount: "GATI-DC",
    image: "/dccharger-robotek.jpg",
    modelType: "phone",
    colors: [
      { name: "Bright Yellow", hex: "#FFEB3B" }
    ],
    description: "Robotek GATI-DC 18W high-speed charger with alligator clamp cables for direct battery connection, perfect for remote power applications.",
    specifications: {
      "Power": "18W Fast Charge",
      "Model": "GATI-DC",
      "Brand": "Robotek",
      "Connection": "Heavy Duty Battery Clamps"
    },
    isContactOnly: true
  },
  {
    id: "megaphone-alpine",
    name: "Alpine Handheld Megaphone",
    category: "Audio",
    price: 0,
    rating: 4.9,
    features: ["300W Powerful Sound", "Quick Folding Handle", "USB/TF Playback Support", "Bluetooth 5.3 Connection"],
    discount: "300W Power",
    image: "/megaphone-alpine.png",
    modelType: "headphone",
    colors: [
      { name: "Crimson Red", hex: "#F44336" }
    ],
    description: "High-power Alpine 300W handheld megaphone with a convenient quick-folding handle, USB/TF card playback, announcement functions, and Bluetooth 5.3 compatibility.",
    specifications: {
      "Power Output": "300 Watts Peak",
      "Model": "722 Maxpro",
      "Brand": "Alpine",
      "Connectivity": "Bluetooth 5.3, USB, TF Card",
      "Handle Type": "Quick Folding"
    },
    isContactOnly: true
  },
  {
    id: "plugtop-april",
    name: "April 2-Pin Plug Top",
    category: "Tools & Hardware",
    price: 0,
    rating: 4.8,
    features: ["6A 240V A.C. Standard", "High-Conductivity Brass Pins", "Flame-Retardant Casing", "Safe & Sensible Quality"],
    discount: "6A Standard",
    image: "/plugtop-april.jpg",
    modelType: "watch",
    colors: [
      { name: "Polar White", hex: "#FFFFFF" }
    ],
    description: "April premium 2-pin electrical plug top designed with high-quality brass pins and impact-resistant casing for 6A 240V A.C. applications.",
    specifications: {
      "Pins": "2-Pin Solid Brass Pins",
      "Rating": "6A 240V A.C.",
      "Brand": "April",
      "Safety": "Flame Retardant, Safe & Sensible"
    },
    isContactOnly: true
  }
];

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<"en" | "hi">("hi");
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);

  // Load language preference from localStorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("sukkhoo_electronic_lang");
    if (savedLang === "en" || savedLang === "hi") {
      setLanguage(savedLang);
    }
  }, []);

  // Sync language selection to localStorage
  useEffect(() => {
    localStorage.setItem("sukkhoo_electronic_lang", language);
  }, [language]);

  // Reactively map products when language changes
  useEffect(() => {
    setProducts(INITIAL_PRODUCTS.map(product => {
      if (language === "hi") {
        const trans = PRODUCT_TRANSLATIONS[product.id];
        if (trans) {
          return {
            ...product,
            name: trans.name,
            category: trans.category,
            features: trans.features,
            discount: trans.discount || product.discount,
            description: trans.description,
            specifications: trans.specifications || product.specifications,
          };
        }
      }
      return product;
    }));
  }, [language]);

  // Sidebar controls
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProduct, setContactProduct] = useState<Product | null>(null);

  const openContact = (product: Product) => {
    setContactProduct(product);
    setContactOpen(true);
  };

  const handleSetSearchQuery = (query: string) => {
    setSearchQuery(query);
    if (query.trim() !== "") {
      setSelectedCategory("All");
    }
  };

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("sukkhoo_electronic_cart");
    const savedWishlist = localStorage.getItem("sukkhoo_electronic_wishlist");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Failed to parse wishlist", e);
      }
    }
  }, []);

  // Save cart/wishlist to localStorage when they change
  useEffect(() => {
    localStorage.setItem("sukkhoo_electronic_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("sukkhoo_electronic_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product, quantity = 1, color?: string) => {
    if (product.isContactOnly) return;
    const selectedColor = color || product.colors[0]?.name || "Default";
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, selectedColor }];
      }
    });
    setCartOpen(true);
  };

  const removeFromCart = (productId: string, color: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.selectedColor === color))
    );
  };

  const updateCartQuantity = (productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const isAlreadyIn = prevWishlist.some((item) => item.id === product.id);
      if (isAlreadyIn) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const toggleCompare = (product: Product) => {
    setCompareList((prevCompare) => {
      const isAlreadyIn = prevCompare.some((item) => item.id === product.id);
      if (isAlreadyIn) {
        return prevCompare.filter((item) => item.id !== product.id);
      } else {
        if (prevCompare.length >= 3) {
          // Replace the last item or ignore. Let's alert/ignore.
          alert("You can compare up to 3 products at a time.");
          return prevCompare;
        }
        return [...prevCompare, product];
      }
    });
    setCompareOpen(true);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        compareList,
        searchQuery,
        selectedCategory,
        priceRange,
        cartOpen,
        wishlistOpen,
        compareOpen,
        contactOpen,
        contactProduct,
        language,
        setLanguage,
        setSearchQuery: handleSetSearchQuery,
        setSelectedCategory,
        setPriceRange,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        toggleCompare,
        clearCart,
        setCartOpen,
        setWishlistOpen,
        setCompareOpen,
        setContactOpen,
        openContact,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
