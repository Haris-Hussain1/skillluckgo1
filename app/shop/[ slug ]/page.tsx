import Image from "next/image";

async function getProduct(slug: string) {
  const res = await fetch(
    `http://localhost/skillluckgo-wp/wp-json/wc/v3/products?slug=${slug}`,
    { cache: "no-store" }
  );

  const data = await res.json();
  return data?.[0];
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return (
      <div className="min-h-screen bg-black pt-[92px] text-white">
        <div className="slg-container py-16 text-sm font-black uppercase tracking-[0.16em]">
          Product not found
        </div>
      </div>
    );
  }

  const src =
    typeof product.images?.[0]?.src === "string" &&
    product.images?.[0]?.src.trim() !== ""
      ? product.images?.[0]?.src
      : null;

  return (
    <div className="min-h-screen bg-white pt-[92px] text-black">
      <div className="slg-container grid gap-8 py-8 md:grid-cols-2 md:py-16">
        <div className="relative aspect-[4/5] bg-[#f5f5f5] shadow-sm">
          {src ? (
            <Image
              src={src}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-black uppercase tracking-[0.16em] text-[#737373]">
              No Image
            </div>
          )}
        </div>

        <div className="bg-white p-6 shadow-sm md:p-8">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
            Product detail
          </p>
          <h1 className="text-3xl font-black uppercase tracking-[0.06em] md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-black text-[#232d64]">
            ${Number(product.price || 0).toFixed(2)}
          </p>

          <div
            className="mt-6 pt-2 text-sm font-medium leading-7 text-[#737373]"
            dangerouslySetInnerHTML={{
              __html: product.description,
            }}
          />

          <a
            href="/shop"
            className="slg-btn slg-btn-dark mt-8 px-6 py-3 text-xs font-black uppercase tracking-[0.16em]"
          >
            Back To Shop
          </a>
        </div>
      </div>
    </div>
  );
}
