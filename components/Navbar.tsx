"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/lib/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link href="/" className="text-white font-bold tracking-widest">
          SKILL LUCK GO
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8 text-gray-300">

          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/shop" className="hover:text-white">Shop</Link>
          <Link href="/collections" className="hover:text-white">Collections</Link>
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/cart" className="hover:text-white">Cart 🛒</Link>

          {/* MY ORDERS (FIXED LOCATION) */}
          {user && (
            <Link href="/my-orders" className="hover:text-white">
              My Orders
            </Link>
          )}

          {!user ? (
            <>
              <Link href="/login" className="hover:text-white">Login</Link>

              <Link
                href="/signup"
                className="bg-white text-black px-4 py-2 rounded-lg font-semibold"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="text-white">{user.name}</span>

              <button
                onClick={logout}
                className="text-red-400 hover:text-red-300"
              >
                Logout
              </button>
            </>
          )}

        </nav>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-black border-t border-white/10"
        >

          <div className="flex flex-col px-6 py-4 gap-4 text-gray-300">

            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/shop" onClick={() => setOpen(false)}>Shop</Link>
            <Link href="/collections" onClick={() => setOpen(false)}>Collections</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            <Link href="/cart" onClick={() => setOpen(false)}>Cart 🛒</Link>

            {/* MY ORDERS (MOBILE FIXED) */}
            {user && (
              <Link href="/my-orders" onClick={() => setOpen(false)}>
                My Orders
              </Link>
            )}

            {!user ? (
              <>
                <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link href="/signup" onClick={() => setOpen(false)}>Sign Up</Link>
              </>
            ) : (
              <>
                <span className="text-white">{user.name}</span>

                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="text-left text-red-400"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </motion.div>
      )}

    </header>
  );
}