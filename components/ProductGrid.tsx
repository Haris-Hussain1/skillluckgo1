"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "@/lib/woocommerce";

export default function ProductGrid({
  tag,
}: {
  tag?: string;
}) {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getProducts({
        tag,
      });

      setProducts(data);
    }

    load();
  }, [tag]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-5xl font-bold mb-12">
        Featured Collection
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {products.map((product: any) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}