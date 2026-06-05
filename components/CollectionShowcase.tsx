"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getTags } from "@/lib/woocommerce";

const COLLECTION_IMAGES: Record<string, string> = {
  "limited-drops":
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  "new-arrivals":
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
  "street-essentials":
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80",
};

const DEFAULT_COLLECTION_IMAGE =
  "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80";

function normalizeKey(value?: string) {
  return value?.toLowerCase().trim().replace(/\s+/g, "-") || "";
}

function getCollectionImage(collection: any) {
  const slugKey = normalizeKey(collection.slug);
  const nameKey = normalizeKey(collection.name);

  return (
    COLLECTION_IMAGES[slugKey] ||
    COLLECTION_IMAGES[nameKey] ||
    DEFAULT_COLLECTION_IMAGE
  );
}

function CollectionSkeleton() {
  return (
    <div className="min-h-56 bg-white shadow-sm">
      <div className="h-32 bg-[#f5f5f5]" />
      <div className="p-5">
        <div className="mb-4 h-8 w-3/4 bg-[#f5f5f5]" />
        <div className="h-4 w-1/2 bg-[#f5f5f5]" />
      </div>
    </div>
  );
}

export default function CollectionShowcase() {
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCollections() {
      try {
        const data = await getTags();
        setCollections(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    }

    loadCollections();
  }, []);

  return (
    <section className="bg-[#f5f5f5] text-black">
      <div className="slg-container slg-section">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
              Live collections
            </p>
            <h2 className="text-3xl font-black uppercase tracking-[0.06em] md:text-5xl">
              Shop the Drops
            </h2>
          </div>
          <Link
            href="/collections"
            className="slg-btn slg-btn-dark w-fit px-5 py-3 text-xs font-black uppercase tracking-[0.16em]"
          >
            All Collections
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-flow-col auto-cols-[75%] gap-4 overflow-x-auto pb-2 sm:auto-cols-[45%] lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible xl:gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <CollectionSkeleton key={index} />
            ))}
          </div>
        ) : collections.length === 0 ? (
          <div className="bg-white p-8 text-sm font-bold uppercase tracking-[0.12em] text-[#737373] shadow-sm">
            No collections found
          </div>
        ) : (
          <div className="grid grid-flow-col auto-cols-[75%] gap-4 overflow-x-auto pb-2 sm:auto-cols-[45%] lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible xl:gap-6">
            {collections.slice(0, 6).map((item: any) => {
              const imageSrc = getCollectionImage(item);

              return (
                <Link
                  key={item.id}
                  href={`/shop?tag=${item.slug}`}
                  className="group min-h-56 bg-white shadow-sm transition-transform hover:-translate-y-1"
                >
                  <div className="relative h-32 overflow-hidden bg-[#f5f5f5]">
                    <Image
                      src={imageSrc}
                      alt={item.name || "Collection image"}
                      fill
                      sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-2xl font-black uppercase tracking-[0.06em]">
                      {item.name}
                    </h3>
                    {typeof item.count === "number" && (
                      <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#737373]">
                        {item.count} products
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
