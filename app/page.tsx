"use client";

import { motion } from "framer-motion";

import ProductGrid from "@/components/ProductGrid";
import CategorySection from "@/components/CategorySection";
import CollectionShowcase from "@/components/CollectionShowcase";

export default function Home() {
  return (
    <motion.main
      className="bg-black text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <section className="relative flex min-h-screen items-center overflow-hidden pt-[92px]">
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

          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="slg-container relative z-10 py-24">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
            Skill Luck Go
          </p>
          <h1 className="hero-title max-w-4xl text-5xl font-black uppercase leading-none tracking-normal md:text-7xl lg:text-8xl">
            BUILT DIFFERENT
          </h1>

          <p className="mt-6 max-w-xl text-base font-semibold leading-7 text-white md:text-lg">
            Premium streetwear cut with vintage sportswear discipline, built for training days and city nights.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#featured-gear"
              className="slg-btn slg-btn-red px-6 py-3 text-center text-xs font-black uppercase tracking-[0.16em]"
            >
              Shop Gear
            </a>
            <a
              href="/collections"
              className="slg-btn slg-btn-navy px-6 py-3 text-center text-xs font-black uppercase tracking-[0.16em]"
            >
              View Collections
            </a>
          </div>
        </div>
      </section>

      <CategorySection />
      <ProductGrid />
      <CollectionShowcase />
    </motion.main>
  );
}
