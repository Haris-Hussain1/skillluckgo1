"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { addToCart } from "@/lib/cart";

export default function ProductCard({ product }: any) {
  const [liked, setLiked] = useState(false);

  if (!product) return null;

  const imageSrc =
    typeof product.image === "string" && product.image.trim() !== ""
      ? product.image
      : "/placeholder.png";

  return (
    <Link href={`/shop/${product.slug}`}>
      <div className="group relative bg-zinc-900 rounded-xl overflow-hidden">

        <div className="relative h-80">

          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />

          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className="absolute top-3 right-3"
          >
            {liked ? "❤️" : "🤍"}
          </button>

        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart({
              id: product.id,
              name: product.name,
              price: Number(product.price),
              image: imageSrc,
              qty: 1,
            });
          }}
          className="w-full bg-white text-black py-2"
        >
          Add to Cart
        </button>

        <div className="p-4">
          <h3>{product.name}</h3>
          <p>{product.price}</p>
        </div>

      </div>
    </Link>
  );
}