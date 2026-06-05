export default function Collections() {
  return (
    <div className="min-h-screen bg-black pt-[92px] text-white">
      <div className="slg-container slg-section">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
          Collections
        </p>
        <h1 className="text-4xl font-black uppercase tracking-[0.06em] md:text-6xl">
          Explore The Drops
        </h1>
        <p className="mt-6 max-w-2xl text-sm font-medium leading-7 text-[#737373] md:text-base">
          Use the shop filters to browse live WooCommerce categories and collection tags.
        </p>
        <a
          href="/shop"
          className="slg-btn slg-btn-light mt-8 px-6 py-3 text-xs font-black uppercase tracking-[0.16em]"
        >
          Open Shop
        </a>
      </div>
    </div>
  );
}
