"use client";

import { motion } from "framer-motion";

import ProductGrid from "@/components/ProductGrid";
import CategorySection from "@/components/CategorySection";
import BrandBanner from "@/components/BrandBanner";
import BrandStory from "@/components/BrandStory";
import CollectionShowcase from "@/components/CollectionShowcase";
import LuxuryBanner from "@/components/LuxuryBanner";

export default function Home() {
  return (
    <motion.main
      className="bg-black text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">

        {/* VIDEO BACKGROUND */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-8xl font-bold">
            BUILT DIFFERENT
          </h1>

          <p className="mt-6 text-gray-300">
            Premium streetwear for modern warriors.
          </p>
        </div>

      </section>

      <CategorySection />
      <ProductGrid />
      <CollectionShowcase />
      <LuxuryBanner />
      <BrandBanner />
      <BrandStory />

    </motion.main>
  );
}