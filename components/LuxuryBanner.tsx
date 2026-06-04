import Image from "next/image";

export default function LuxuryBanner() {
  return (
    <section className="w-full grid md:grid-cols-2 bg-black text-white">

      {/* LEFT CONTENT */}
      <div className="flex items-center justify-center p-16 bg-white text-black">

        <div className="max-w-md">

          <p className="uppercase tracking-[0.3em] text-sm mb-4">
            Limited Edition
          </p>

          <h2 className="text-5xl font-bold mb-6 leading-tight">
            Built For Warriors
          </h2>

          <p className="text-zinc-700 mb-8">
            Premium craftsmanship. Limited quantities. No compromises.
            Designed for those who move differently.
          </p>

          <button className="bg-black text-white px-8 py-4 hover:opacity-80 transition">
            EXPLORE
          </button>

        </div>

      </div>

      {/* RIGHT IMAGE (FIXED) */}
      <div className="relative h-[500px] md:h-auto">

        <Image
          src="https://images.unsplash.com/photo-1507679799987-c73779587ccf"
          alt="Luxury"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />

      </div>

    </section>
  );
}