"use client";

import { useEffect, useState } from "react";
import { getCategories } from "@/lib/woocommerce";

export default function CategorySection() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-10">Shop by Category</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((cat: any) => {
          const imageSrc =
            cat.image?.src && cat.image.src.trim() !== ""
              ? cat.image.src
              : null;

          return (
            <div
              key={cat.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg"
            >
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={cat.name}
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition duration-500"
                />
              ) : (
                <div className="w-full h-[300px] bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}

              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">
                  {cat.name}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}