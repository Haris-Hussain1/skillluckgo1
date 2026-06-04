export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-4 gap-12">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              SKILL LUCK GO
            </h2>

            <p className="text-zinc-400">
              Global streetwear built for modern warriors.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              SHOP
            </h3>

            <ul className="space-y-2 text-zinc-400">
              <li>New Arrivals</li>
              <li>Hoodies</li>
              <li>T-Shirts</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              COMPANY
            </h3>

            <ul className="space-y-2 text-zinc-400">
              <li>About</li>
              <li>Contact</li>
              <li>Shipping</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              FOLLOW
            </h3>

            <ul className="space-y-2 text-zinc-400">
              <li>Instagram</li>
              <li>TikTok</li>
              <li>Facebook</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-zinc-500 text-sm">
          © 2026 Skill Luck Go. All rights reserved.
        </div>

      </div>

    </footer>
  );
}