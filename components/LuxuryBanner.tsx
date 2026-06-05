import Link from "next/link";

export default function LuxuryBanner() {
  return (
    <section className="bg-black text-white">
      <div className="grid md:grid-cols-2">
        <div className="flex min-h-[420px] items-center p-8 md:p-16">
          <div className="max-w-lg">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
              Limited edition
            </p>
            <h2 className="text-4xl font-black uppercase leading-tight tracking-[0.04em] md:text-6xl">
              Built For Daily Victory
            </h2>
            <p className="mt-6 text-sm font-medium leading-7 text-[#737373] md:text-base">
              Sharp silhouettes, heavyweight contrast, and functional layers for the uniform you reach for first.
            </p>
            <Link
              href="/shop"
              className="slg-btn slg-btn-light mt-8 px-6 py-3 text-xs font-black uppercase tracking-[0.16em]"
            >
              Explore Shop
            </Link>
          </div>
        </div>

        <div className="grid min-h-[420px] grid-cols-2">
          <div className="bg-[#232d64]" />
          <div className="grid grid-rows-2">
            <div className="bg-white" />
            <div className="bg-[#d93831]" />
          </div>
        </div>
      </div>
    </section>
  );
}
