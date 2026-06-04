"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  getProducts,
  getCategories,
  getTags,
} from "@/lib/woocommerce";
import ProductCard from "@/components/ProductCard";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);

  const category = searchParams.get("category");
  const tag = searchParams.get("tag");
  const sort = searchParams.get("sort");

  const sortOptions = [
    { label: "Newest", value: "date_desc" },
    { label: "Price: Low to High", value: "price_asc" },
    { label: "Price: High to Low", value: "price_desc" },
  ];

  // LOAD PRODUCTS
  useEffect(() => {
    async function load() {
      const params: any = { category, tag, sort };
      const data = await getProducts(params);
      setProducts(data);
    }
    load();
  }, [category, tag, sort]);

  // LOAD FILTERS
  useEffect(() => {
    getCategories().then(setCategories);
    getTags().then(setTags);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* SIDEBAR */}
      <aside className="w-64 p-6 border-r border-white/10">

        <h2 className="text-xl font-bold mb-4">Categories</h2>

        <button
          onClick={() => router.push("/shop")}
          className="block text-gray-400 hover:text-white mb-2"
        >
          All Products
        </button>

        <div className="space-y-2 mb-8">
          {categories.map((cat: any) => (
            <button
              key={cat.id}
              onClick={() => router.push(`/shop?category=${cat.slug}`)}
              className="block text-left text-gray-300 hover:text-white"
            >
              {cat.name}
            </button>
          ))}
        </div>

        <h2 className="text-xl font-bold mb-4">Collections</h2>

        <div className="space-y-2">
          {tags.map((t: any) => (
            <button
              key={t.id}
              onClick={() => router.push(`/shop?tag=${t.slug}`)}
              className="block text-left text-gray-300 hover:text-white"
            >
              {t.name}
            </button>
          ))}
        </div>

      </aside>

      {/* MAIN */}
      <main className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-6">Shop</h1>

        {/* SORTING */}
        <div className="flex gap-3 mb-6">
          {sortOptions.map((s) => (
            <button
              key={s.value}
              onClick={() =>
                router.push(
                  `/shop?category=${category || ""}&tag=${tag || ""}&sort=${s.value}`
                )
              }
              className="px-3 py-1 border border-white/20 hover:bg-white hover:text-black transition"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* ACTIVE FILTERS */}
        <div className="flex gap-2 mb-6 flex-wrap">

          {category && (
            <button
              onClick={() => router.push("/shop")}
              className="px-3 py-1 bg-white text-black rounded-full"
            >
              Category: {category} ✕
            </button>
          )}

          {tag && (
            <button
              onClick={() => router.push("/shop")}
              className="px-3 py-1 bg-white text-black rounded-full"
            >
              Tag: {tag} ✕
            </button>
          )}

          {sort && (
            <button
              onClick={() => router.push("/shop")}
              className="px-3 py-1 bg-white text-black rounded-full"
            >
              Sort: {sort} ✕
            </button>
          )}

        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((p: any) => (
            <ProductCard
              key={p.id}
              product={{
                name: p.name,
                slug: p.slug,
                price: `$${p.price}`,
                image: p.images?.[0]?.src || "",
              }}
            />
          ))}
        </div>

      </main>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
