"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { addToCart } from "@/lib/cart";

function getProductImage(product: any) {
  const imageCandidates = [
    ...(Array.isArray(product.images)
      ? product.images.map((image: any) => image?.src || image?.url)
      : []),
    product.image?.src,
    product.image,
    product.thumbnail,
    product.featured_image,
    product.featuredImage,
  ];

  return (
    imageCandidates.find(
      (src) => typeof src === "string" && src.trim().length > 0
    ) || null
  );
}

export default function ProductCard({ product }: any) {
  const [adding, setAdding] = useState(false);

  if (!product) return null;

  const imageSrc: string | null = getProductImage(product);
  const price = product.price || product.regular_price || "0";
  const rating = Number(product.average_rating || product.rating || 0);
  const displayPrice = Number(price).toFixed(2);

  return (
    <article className="group bg-white text-black shadow-sm transition-transform hover:-translate-y-1">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#f5f5f5]">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={product.name || "Product image"}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          ) : (
            <Image
              src="/placeholder.png"
              alt="Product image unavailable"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover opacity-70"
            />
          )}
        </div>
      </Link>

      <div className="p-4">
        <div className="mb-3 flex min-h-12 items-start justify-between gap-4">
          <Link href={`/shop/${product.slug}`} className="block">
            <h3 className="text-sm font-black uppercase tracking-[0.08em] leading-5">
              {product.name}
            </h3>
          </Link>
          <p className="whitespace-nowrap text-sm font-black text-[#232d64]">
            ${displayPrice}
          </p>
        </div>

        {rating > 0 && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[#737373]">
            Rating {rating.toFixed(1)} / 5
          </p>
        )}

        <button
          onClick={async () => {
            if (adding) return;

            try {
              setAdding(true);
              await Promise.resolve(
                addToCart({
                  id: product.id,
                  name: product.name,
                  price: Number(price),
                  image: imageSrc || "",
                  qty: 1,
                })
              );
              await new Promise((resolve) => setTimeout(resolve, 300));
            } finally {
              setAdding(false);
            }
          }}
          disabled={adding}
          className="slg-btn slg-btn-dark w-full px-4 py-3 text-xs font-black uppercase tracking-[0.16em]"
        >
          {adding && <span className="slg-spinner" aria-hidden="true" />}
          {adding ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
