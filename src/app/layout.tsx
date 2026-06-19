import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MouseFollower } from "@/components/MouseFollower";
import { Cart } from "@/components/Cart";
import { Wishlist } from "@/components/Wishlist";
import { CompareModal } from "@/components/CompareModal";
import { ContactModal } from "@/components/ContactModal";
import { LenisScroll } from "@/components/LenisScroll";

export const metadata: Metadata = {
  title: "Sukkhoo Electronic | Modern Electronics & Technology Store",
  description: "Sukkhoo Electronic offers quality electronics, gadgets, accessories, and technology solutions. Discover modern products with trusted service and competitive pricing.",
  keywords: "Sukkhoo Electronic, electronics store, gadgets, smart devices, technology products, electronic accessories, home electronics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-bg-dark text-foreground selection:bg-accent selection:text-white">
        <StoreProvider>
          {/* Smooth Scroll */}
          <LenisScroll />

          {/* Custom Cursor */}
          <MouseFollower />

          {/* Intro boot loader */}
          <Loader />

          {/* Header & Global Panels */}
          <Navbar />
          <Cart />
          <Wishlist />
          <CompareModal />
          <ContactModal />

          {/* Main Showroom Viewport */}
          <main className="flex-grow pt-20">{children}</main>

          {/* Footer Coordinates */}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
