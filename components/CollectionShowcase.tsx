import Image from "next/image";

export default function CollectionShowcase() {
  const collections = [
    {
      title: "NEW ARRIVALS",
      image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234",
    },
    {
      title: "STREET ESSENTIALS",
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    },
    {
      title: "LIMITED DROPS",
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    },
  ];

  return (
    <section className="w-full py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16 tracking-wide">
          COLLECTIONS
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {collections.map((item) => (
            <div
              key={item.title}
              className="relative group overflow-hidden h-[500px]"
            >

              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/50"></div>

              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">

                <h3 className="text-3xl font-bold tracking-wide">
                  {item.title}
                </h3>

                <button className="mt-5 border border-white px-6 py-3 hover:bg-white hover:text-black transition">
                  SHOP NOW
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}