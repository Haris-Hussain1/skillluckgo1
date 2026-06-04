"use client";

import { useEffect, useState } from "react";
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

  // Load cart
  useEffect(() => {
    setCart(getCart());
  }, []);

  const refresh = () => setCart(getCart());

  // SUBTOTAL (original price)
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // TOTAL (discount applied if first order)
  const total = cart.reduce((sum, item) => {
    const price = isFirstOrder()
      ? getDiscountedPrice(item.price)
      : item.price;

    return sum + price * item.qty;
  }, 0);

  // 🧠 CLEAN + SECURE CHECKOUT FLOW
  const handleCheckout = async () => {
    // 1. AUTH CHECK
    if (!user) {
      setShowAuthPopup(true);
      return;
    }

    // 2. CART CHECK
    if (!cart.length) return;

    try {
      setLoading(true);

      // 3. SECURE API CALL (JWT AUTO ATTACHED)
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

      // 4. SUCCESS FLOW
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
      <div className="min-h-screen bg-black text-white p-10">
        <h1 className="text-4xl font-bold mb-10">Your Cart</h1>

        {/* CART ITEMS */}
        <div className="space-y-6">
          {cart.map((item) => {
            const src =
              typeof item.image === "string" &&
              item.image.trim() !== ""
                ? item.image
                : null;

            return (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b border-white/10 pb-4"
              >
                {src ? (
                  <img
                    src={src}
                    className="w-20 h-20 object-cover"
                    alt={item.name}
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-800" />
                )}

                <div className="flex-1">
                  <h2 className="font-semibold">{item.name}</h2>
                  <p>${item.price}</p>

                  <div className="flex gap-3 mt-2 items-center">
                    <button
                      onClick={() => {
                        updateQty(item.id, item.qty - 1);
                        refresh();
                      }}
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => {
                        updateQty(item.id, item.qty + 1);
                        refresh();
                      }}
                    >
                      +
                    </button>

                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        refresh();
                      }}
                      className="text-red-400 ml-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* DISCOUNT BANNER */}
        {isFirstOrder() && cart.length > 0 && (
          <div className="mt-6 p-4 border border-green-500/30 bg-green-500/10 text-green-300 rounded">
            🎉 First Order Discount Applied: 40% OFF
          </div>
        )}

        {/* PRICE SUMMARY */}
        <div className="mt-10 text-xl">
          {isFirstOrder() && (
            <p className="line-through text-gray-500">
              Original: ${subtotal.toFixed(2)}
            </p>
          )}

          <p className="text-2xl font-bold">
            Total: ${total.toFixed(2)}
          </p>
        </div>

        {/* CHECKOUT */}
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="mt-6 bg-white text-black px-6 py-3 font-semibold disabled:opacity-50"
        >
          {loading ? "Processing..." : "Checkout"}
        </button>
      </div>

      {/* AUTH POPUP */}
      {showAuthPopup && (
        <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-zinc-900 border border-white/10 rounded-2xl p-8 text-center">

            <h2 className="text-3xl font-bold mb-4">
              🔐 Login Required
            </h2>

            <p className="text-gray-300 mb-8">
              Please login or create an account to continue checkout.
            </p>

            <div className="flex flex-col gap-3">
              <Link
                href="/login"
                className="bg-white text-black py-3 rounded-lg font-semibold"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="border border-white/20 py-3 rounded-lg"
              >
                Create Account
              </Link>

              <button
                onClick={() => setShowAuthPopup(false)}
                className="text-gray-400 mt-2"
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