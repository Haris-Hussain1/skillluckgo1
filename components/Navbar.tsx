"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/collections", label: "Collections" },
    { href: "/about", label: "About" },
    { href: "/cart", label: "Cart" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-black text-white">
      <div className="flex h-8 overflow-hidden bg-[#d93831] text-white">
        <div className="slg-announcement-track items-center whitespace-nowrap text-xs font-black uppercase tracking-[0.16em]">
          <span className="px-6">
            40% OFF ON YOUR FIRST ORDER - LIMITED TIME OFFER - SHOP NOW - 40% OFF ON YOUR FIRST ORDER
          </span>
          <span className="px-6">
            40% OFF ON YOUR FIRST ORDER - LIMITED TIME OFFER - SHOP NOW - 40% OFF ON YOUR FIRST ORDER
          </span>
        </div>
      </div>

      <div className="bg-black/95 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
        <div className="slg-container flex h-[60px] items-center justify-between">
          <Link
            href="/"
            className="text-sm font-black uppercase tracking-[0.28em]"
          >
            SKILL LUCK GO
          </Link>

          <nav className="hidden h-full items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex h-full items-center px-4 text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:text-[#d93831] ${
                  isActive(link.href) ? "text-[#d93831]" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <Link
                href="/my-orders"
                className={`flex h-full items-center px-4 text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:text-[#d93831] ${
                  isActive("/my-orders") ? "text-[#d93831]" : "text-white"
                }`}
              >
                My Orders
              </Link>
            )}

            {!user ? (
              <>
                <Link
                  href="/login"
                  className="flex h-full items-center px-4 text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:text-[#d93831]"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="slg-btn slg-btn-navy px-4 py-3 text-xs font-black uppercase tracking-[0.16em]"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <span className="flex h-full items-center px-4 text-xs font-bold uppercase tracking-[0.16em]">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="slg-btn px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-[#d93831] hover:bg-[#d93831] hover:text-white"
                >
                  Logout
                </button>
              </>
            )}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="slg-btn border border-white/30 px-4 py-3 text-xs font-black uppercase tracking-[0.18em] md:hidden"
            aria-label="Toggle navigation"
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <div className="bg-black shadow-[0_12px_30px_rgba(0,0,0,0.35)] md:hidden">
          <div className="slg-container flex flex-col py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-sm font-bold uppercase tracking-[0.16em] ${
                  isActive(link.href) ? "text-[#d93831]" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <Link
                href="/my-orders"
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-bold uppercase tracking-[0.16em]"
              >
                My Orders
              </Link>
            )}

            {!user ? (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm font-bold uppercase tracking-[0.16em]"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="slg-btn slg-btn-navy mt-4 px-4 py-3 text-center text-sm font-black uppercase tracking-[0.16em]"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <span className="py-3 text-sm font-bold uppercase tracking-[0.16em]">
                  {user.name}
                </span>
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="slg-btn justify-start py-3 text-left text-sm font-black uppercase tracking-[0.16em] text-[#d93831]"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
