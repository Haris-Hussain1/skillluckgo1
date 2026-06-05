export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="slg-container py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h2 className="mb-4 text-xl font-black uppercase tracking-[0.18em]">
              SKILL LUCK GO
            </h2>
            <p className="text-sm font-medium leading-6 text-[#737373]">
              Premium streetwear built on discipline, contrast, and everyday movement.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-[#d93831]">
              SHOP
            </h3>
            <ul className="space-y-2 text-sm font-bold uppercase tracking-[0.1em] text-white">
              <li>New Arrivals</li>
              <li>Hoodies</li>
              <li>T-Shirts</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-[#d93831]">
              COMPANY
            </h3>
            <ul className="space-y-2 text-sm font-bold uppercase tracking-[0.1em] text-white">
              <li>About</li>
              <li>Contact</li>
              <li>Shipping</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-[#d93831]">
              FOLLOW
            </h3>
            <ul className="space-y-2 text-sm font-bold uppercase tracking-[0.1em] text-white">
              <li>Instagram</li>
              <li>TikTok</li>
              <li>Facebook</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-2 text-xs font-bold uppercase tracking-[0.14em] text-[#737373]">
          (c) 2026 Skill Luck Go. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
