"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/lib/woocommerce";

const CATEGORY_IMAGES: Record<string, string> = {
  accessories:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80",
  men:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80",
  women:
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80",
  "women-cloth":
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80",
  shoes:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
  sale:
    "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=400&q=80",
  "new-arrivals":
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
  uncategorized:
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80",
};

const DEFAULT_CATEGORY_IMAGE =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80";

function normalizeKey(value?: string) {
  return value?.toLowerCase().trim().replace(/\s+/g, "-") || "";
}

function getCategoryImage(category: any) {
  if (typeof category.image?.src === "string" && category.image.src.trim()) {
    return category.image.src;
  }

  const slugKey = normalizeKey(category.slug);
  const nameKey = normalizeKey(category.name);

  return (
    CATEGORY_IMAGES[slugKey] ||
    CATEGORY_IMAGES[nameKey] ||
    DEFAULT_CATEGORY_IMAGE
  );
}

function CategorySkeleton() {
  return (
    <div className="min-h-64 bg-white/10 shadow-sm">
      <div className="h-44 bg-white/15" />
      <div className="p-4">
        <div className="h-4 w-2/3 bg-white/15" />
        <div className="mt-3 h-3 w-1/3 bg-white/15" />
      </div>
    </div>
  );
}

export default function CategorySection() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getCategories();
        setCategories(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <section className="bg-black text-white">
      <div className="slg-container slg-section">
        <div className="mb-10 flex items-end justify-between gap-8">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
              Departments
            </p>
            <h2 className="text-3xl font-black uppercase tracking-[0.06em] md:text-5xl">
              Shop by Category
            </h2>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-flow-col auto-cols-[75%] gap-4 overflow-x-auto pb-2 sm:auto-cols-[45%] lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible xl:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <CategorySkeleton key={index} />
            ))}
          </div>
        ) : (
          <div className="grid grid-flow-col auto-cols-[75%] gap-4 overflow-x-auto pb-2 sm:auto-cols-[45%] lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible xl:gap-6">
            {categories.map((cat: any) => {
              const imageSrc = getCategoryImage(cat);

              return (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.slug}`}
                  className="group min-h-64 overflow-hidden bg-white/10 shadow-sm transition-colors hover:bg-white/15"
                >
                  <div className="relative h-44 overflow-hidden bg-white">
                    <Image
                      src={imageSrc}
                      alt={cat.name || "Category image"}
                      fill
                      sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-black uppercase tracking-[0.12em]">
                      {cat.name}
                    </h3>
                    {typeof cat.count === "number" && (
                      <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-[#737373]">
                        {cat.count} items
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
