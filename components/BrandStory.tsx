export default function BrandStory() {
  const src =
    typeof "https://images.unsplash.com/photo-1520975682031-a9cefbfb70b6" ===
    "string"
      ? "https://images.unsplash.com/photo-1520975682031-a9cefbfb70b6"
      : null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-6">Our Philosophy</h2>

        <p className="text-gray-400 leading-relaxed">
          Skill Luck Go is built for those who don’t follow trends — they create them.
          Every piece represents discipline, identity, and fearless ambition.
        </p>
      </div>

      {src ? (
        <img
          src={src}
          className="w-full h-[400px] object-cover"
          alt="Brand Story"
        />
      ) : (
        <div className="w-full h-[400px] bg-gray-800" />
      )}
    </section>
  );
}