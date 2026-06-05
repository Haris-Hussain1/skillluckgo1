"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  getProducts,
  getCategories,
  getTags,
} from "@/lib/woocommerce";
import ProductCard from "@/components/ProductCard";

function ShopSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="bg-white shadow-sm">
          <div className="aspect-[4/5] bg-[#f5f5f5]" />
          <div className="space-y-4 p-4">
            <div className="h-4 w-3/4 bg-[#f5f5f5]" />
            <div className="h-4 w-1/3 bg-[#f5f5f5]" />
            <div className="h-11 w-full bg-[#f5f5f5]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category");
  const tag = searchParams.get("tag");
  const sort = searchParams.get("sort");

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);

        const data = await getProducts({
          category,
          tag,
          sort,
        });

        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [category, tag, sort]);

  useEffect(() => {
    async function loadFilters() {
      try {
        const cats = await getCategories();
        const tagData = await getTags();

        setCategories(Array.isArray(cats) ? cats : []);
        setTags(Array.isArray(tagData) ? tagData : []);
      } catch (err) {
        console.error(err);
      }
    }

    loadFilters();
  }, []);

  return (
    <div className="min-h-screen bg-white pt-[92px] text-black">
      <div className="bg-black text-white">
        <div className="slg-container py-12 md:py-16">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
            WooCommerce catalog
          </p>
          <h1 className="text-4xl font-black uppercase tracking-[0.06em] md:text-6xl">
            Shop
          </h1>
        </div>
      </div>

      <div className="slg-container grid gap-8 py-8 lg:grid-cols-[260px_1fr] lg:py-12">
        <aside className="bg-white p-4 shadow-sm lg:sticky lg:top-[116px] lg:self-start">
          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.16em]">
            Categories
          </h2>

          <button
            onClick={() => router.push("/shop")}
            className={`mb-2 block w-full border px-3 py-2 text-left text-xs font-black uppercase tracking-[0.12em] transition-colors ${
              !category && !tag
                ? "border-[#d93831] bg-[#d93831] text-white"
                : "border-[#e5e7eb] text-black hover:border-[#d93831]"
            }`}
          >
            All Products
          </button>

          <div className="mb-8 space-y-2">
            {categories.map((cat: any) => (
              <button
                key={cat.id}
                onClick={() => router.push(`/shop?category=${cat.slug}`)}
                className={`block w-full border px-3 py-2 text-left text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                  category === cat.slug
                    ? "border-[#d93831] bg-[#d93831] text-white"
                    : "border-[#e5e7eb] text-[#737373] hover:border-[#d93831] hover:text-black"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.16em]">
            Collections
          </h2>

          <div className="space-y-2">
            {tags.map((t: any) => (
              <button
                key={t.id}
                onClick={() => router.push(`/shop?tag=${t.slug}`)}
                className={`block w-full border px-3 py-2 text-left text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                  tag === t.slug
                    ? "border-[#232d64] bg-[#232d64] text-white"
                    : "border-[#e5e7eb] text-[#737373] hover:border-[#232d64] hover:text-black"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </aside>

        <main>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-[#d93831]">
                Live products
              </p>
              <h2 className="text-3xl font-black uppercase tracking-[0.06em]">
                {category || tag ? "Filtered Gear" : "All Gear"}
              </h2>
            </div>
            <select
              value={sort || ""}
              onChange={(event) => {
                const value = event.target.value;
                const nextParams = new URLSearchParams(searchParams.toString());

                if (value) {
                  nextParams.set("sort", value);
                } else {
                  nextParams.delete("sort");
                }

                const query = nextParams.toString();
                router.push(query ? `/shop?${query}` : "/shop");
              }}
              className="h-11 border border-black bg-white px-3 text-xs font-black uppercase tracking-[0.12em] text-black"
            >
              <option value="">Default Sort</option>
              <option value="price_asc">Price Low</option>
              <option value="price_desc">Price High</option>
            </select>
          </div>

        {loading ? (
          <ShopSkeleton />
        ) : products.length === 0 ? (
          <div className="bg-[#f5f5f5] p-8 text-sm font-bold uppercase tracking-[0.12em] text-[#737373] shadow-sm">
            No products found
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((p: any) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
        </main>
      </div>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-[92px] text-black">
          <div className="slg-container py-12">
            <ShopSkeleton />
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
