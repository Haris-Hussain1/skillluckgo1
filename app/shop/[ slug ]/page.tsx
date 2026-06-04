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
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white p-20">
        Product not found
      </div>
    );
  }

  const src =
    typeof product.images?.[0]?.src === "string" &&
    product.images?.[0]?.src.trim() !== ""
      ? product.images?.[0]?.src
      : null;

  return (
    <div className="min-h-screen bg-black text-white p-20">
      <div className="grid md:grid-cols-2 gap-10">
        {src ? (
          <img
            src={src}
            alt={product.name}
            className="w-full rounded-xl"
          />
        ) : (
          <div className="w-full h-[400px] bg-gray-800 rounded-xl" />
        )}

        <div>
          <h1 className="text-4xl font-bold">{product.name}</h1>

          <p className="text-gray-400 mt-4 text-xl">${product.price}</p>

          <div
            className="mt-6 text-gray-300"
            dangerouslySetInnerHTML={{
              __html: product.description,
            }}
          />

          <button className="mt-8 bg-white text-black px-6 py-3 font-semibold">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}