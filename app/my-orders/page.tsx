"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/AuthContext";

export default function MyOrdersPage() {
  const { user } = useAuth();

  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const res = await fetch("/api/my-orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: user.id,
          }),
        });

        const data = await res.json();

        if (data.success) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        console.error("Failed to load orders:", err);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Please login to view your orders.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-10">
        <h1 className="text-4xl font-bold">My Orders</h1>

        <p className="text-gray-400 mt-2">
          Track your purchases and order history
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto">
        {loading ? (
          <div className="text-gray-400">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="text-gray-400">
            No orders found yet.
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: any) => (
              <div
                key={order.id}
                className="border border-white/10 bg-zinc-900/40 rounded-xl p-6 hover:border-white/20 transition"
              >
                {/* TOP ROW */}
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold">
                    Order #{order.id}
                  </h2>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === "completed"
                        ? "bg-green-500/20 text-green-400"
                        : order.status === "processing"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-gray-500/20 text-gray-300"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* ORDER META */}
                <div className="text-sm text-gray-400 space-y-1">
                  <p>
                    Total:{" "}
                    <span className="text-white font-semibold">
                      ${order.total}
                    </span>
                  </p>

                  <p>
                    Date:{" "}
                    {new Date(order.date_created).toLocaleDateString()}
                  </p>
                </div>

                {/* ITEMS */}
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-gray-400 mb-2 text-sm">
                    Items:
                  </p>

                  <div className="space-y-1">
                    {order.line_items?.map((item: any) => (
                      <div
                        key={item.id}
                        className="text-sm text-gray-300 flex justify-between"
                      >
                        <span>• {item.name}</span>

                        <span className="text-gray-500">
                          × {item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}