import React from "react";
import { Hero } from "@/components/Hero";
import { StatsSection } from "@/components/StatsSection";
import { Categories } from "@/components/Categories";
import { OwnerShowcase } from "@/components/OwnerShowcase";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Reviews } from "@/components/Reviews";
import { Brands } from "@/components/Brands";

export default function Home() {
  return (
    <div className="relative overflow-hidden w-full">
      {/* 1. Hero Landing Node */}
      <Hero />

      {/* 2. Live Telemetry Counters */}
      <StatsSection />

      {/* 3. Product Taxonomy Categories Matrix */}
      <Categories />

      {/* 6. Featured Catalog and Store Grid */}
      <FeaturedProducts />

      {/* 5. Corporate Founder Bio */}
      <OwnerShowcase />

      {/* 7. Corporate Assurances Grid */}
      <WhyChooseUs />

      {/* 8. Client Review Logs */}
      <Reviews />

      {/* 9. Trust Brand Scrolling Ticker */}
      <Brands />
    </div>
  );
}
export const dynamic = "force-dynamic";
