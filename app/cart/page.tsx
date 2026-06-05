"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getCart, removeFromCart, updateQty, clearCart } from "@/lib/cart";
import { useAuth } from "@/lib/AuthContext";
import { authFetch } from "@/lib/authFetch";

import {
  isFirstOrder,
  getDiscountedPrice,
  markOrderCompleted,
} from "@/lib/discount";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAuthPopup, setShowAuthPopup] = useState(false);

  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setCart(getCart());
  }, []);

  const refresh = () => setCart(getCart());

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const total = cart.reduce((sum, item) => {
    const price = isFirstOrder() ? getDiscountedPrice(item.price) : item.price;
    return sum + price * item.qty;
  }, 0);

  const handleCheckout = async () => {
    if (loading) return;

    if (!user) {
      setShowAuthPopup(true);
      return;
    }

    if (!cart.length) return;

    try {
      setLoading(true);

      const res = await authFetch("/api/auth/orders", {
        method: "POST",
        body: JSON.stringify({
          cart,
          isFirstOrder: isFirstOrder(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Order failed");
      }

      markOrderCompleted();
      clearCart();
      setCart([]);

      alert(`Order placed successfully! ID: ${data.orderId}`);

      router.push("/my-orders");
    } catch (err) {
      console.error(err);
      alert("Something went wrong while placing order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-white pt-[92px] text-black">
        <div className="bg-black text-white">
          <div className="slg-container py-12">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
              Checkout
            </p>
            <h1 className="text-4xl font-black uppercase tracking-[0.06em] md:text-6xl">
              Your Cart
            </h1>
          </div>
        </div>

        <div className="slg-container grid gap-8 py-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cart.length === 0 ? (
              <div className="bg-[#f5f5f5] p-8 text-sm font-bold uppercase tracking-[0.12em] text-[#737373] shadow-sm">
                Your cart is empty
              </div>
            ) : (
              cart.map((item) => {
                const src =
                  typeof item.image === "string" && item.image.trim() !== ""
                    ? item.image
                    : null;

                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-[80px_1fr] gap-4 bg-white p-4 shadow-sm sm:grid-cols-[96px_1fr]"
                  >
                    <div className="relative h-20 w-20 bg-[#f5f5f5] sm:h-24 sm:w-24">
                      {src ? (
                        <Image
                          src={src}
                          fill
                          sizes="96px"
                          className="object-cover"
                          alt={item.name}
                        />
                      ) : null}
                    </div>

                    <div>
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <h2 className="text-sm font-black uppercase tracking-[0.08em]">
                          {item.name}
                        </h2>
                        <p className="text-sm font-black text-[#232d64]">
                          ${Number(item.price).toFixed(2)}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => {
                            updateQty(item.id, item.qty - 1);
                            refresh();
                          }}
                          className="h-9 w-9 border border-black text-sm font-black"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>

                        <span className="flex h-9 min-w-10 items-center justify-center border border-[#e5e7eb] px-3 text-sm font-black">
                          {item.qty}
                        </span>

                        <button
                          onClick={() => {
                            updateQty(item.id, item.qty + 1);
                            refresh();
                          }}
                          className="h-9 w-9 border border-black text-sm font-black"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>

                        <button
                          onClick={() => {
                            removeFromCart(item.id);
                            refresh();
                          }}
                          className="ml-auto h-9 border border-[#d93831] px-3 text-xs font-black uppercase tracking-[0.12em] text-[#d93831] transition-colors hover:bg-[#d93831] hover:text-white"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <aside className="bg-white p-6 shadow-sm lg:self-start">
            <h2 className="mb-6 text-sm font-black uppercase tracking-[0.16em]">
              Order Summary
            </h2>

            {isFirstOrder() && cart.length > 0 && (
              <div className="mb-6 border border-[#232d64] bg-[#f5f5f5] p-4 text-xs font-black uppercase tracking-[0.12em] text-[#232d64]">
                First order discount applied: 40% off
              </div>
            )}

            <div className="space-y-3 text-sm font-bold uppercase tracking-[0.08em]">
              {isFirstOrder() && (
                <p className="flex justify-between text-[#737373] line-through">
                  <span>Original</span>
                  <span>${subtotal.toFixed(2)}</span>
                </p>
              )}
              <p className="flex justify-between text-xl font-black text-black">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </p>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading || cart.length === 0}
              className="slg-btn slg-btn-dark mt-6 w-full px-6 py-3 text-xs font-black uppercase tracking-[0.16em]"
            >
              {loading && <span className="slg-spinner" aria-hidden="true" />}
              {loading ? "Processing..." : "Checkout"}
            </button>
          </aside>
        </div>
      </div>

      {showAuthPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 px-6">
          <div className="w-full max-w-md border border-white bg-black p-8 text-center text-white">
            <h2 className="mb-4 text-3xl font-black uppercase tracking-[0.06em]">
              Login Required
            </h2>

            <p className="mb-8 text-sm font-medium leading-6 text-[#737373]">
              Please login or create an account to continue checkout.
            </p>

            <div className="flex flex-col gap-3">
              <Link
                href="/login"
                className="border border-white bg-white py-3 text-xs font-black uppercase tracking-[0.16em] text-black"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="border border-white py-3 text-xs font-black uppercase tracking-[0.16em]"
              >
                Create Account
              </Link>

              <button
                onClick={() => setShowAuthPopup(false)}
                className="mt-2 py-3 text-xs font-black uppercase tracking-[0.16em] text-[#d93831]"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
