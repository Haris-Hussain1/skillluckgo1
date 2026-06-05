"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "@/lib/woocommerce";

function ProductSkeleton() {
  return (
    <div className="bg-white shadow-sm">
      <div className="aspect-[4/5] bg-[#f5f5f5]" />
      <div className="space-y-4 p-4">
        <div className="h-4 w-3/4 bg-[#f5f5f5]" />
        <div className="h-4 w-1/3 bg-[#f5f5f5]" />
        <div className="h-11 w-full bg-[#f5f5f5]" />
      </div>
    </div>
  );
}

export default function ProductGrid({ tag }: { tag?: string }) {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await getProducts({ tag });
        setProducts(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [tag]);

  return (
    <section id="featured-gear" className="bg-white text-black">
      <div className="slg-container slg-section">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
              Featured
            </p>
            <h2 className="text-3xl font-black uppercase tracking-[0.06em] md:text-5xl">
              Featured Gear
            </h2>
          </div>
          <p className="max-w-sm text-sm font-medium leading-6 text-[#737373]">
            New essentials selected from the latest live inventory.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-[#f5f5f5] p-8 text-sm font-bold uppercase tracking-[0.12em] text-[#737373] shadow-sm">
            No products found
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
            {products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
