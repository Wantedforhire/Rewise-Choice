import React from "react";
import HeroSection from "../components/home/HeroSection";
import PromoStrip from "../components/home/PromoStrip";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CategoryGrid from "../components/home/CategoryGrid";
import Newsletter from "../components/home/Newsletter";

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <PromoStrip />
      <FeaturedProducts />
      <CategoryGrid />
      <Newsletter />
    </div>
  );
}