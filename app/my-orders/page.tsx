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
      <div className="flex min-h-screen items-center justify-center bg-black px-6 pt-[92px] text-center text-sm font-black uppercase tracking-[0.16em] text-white">
        Please login to view your orders.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-[92px] text-black">
      <div className="bg-black text-white">
        <div className="slg-container py-12">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
            Account
          </p>
          <h1 className="text-4xl font-black uppercase tracking-[0.06em] md:text-6xl">
            My Orders
          </h1>
          <p className="mt-4 text-sm font-medium leading-6 text-[#737373]">
            Track your purchases and order history.
          </p>
        </div>
      </div>

      <div className="slg-container py-8">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="bg-white p-6 shadow-sm">
                <div className="mb-6 h-5 w-36 bg-[#f5f5f5]" />
                <div className="h-4 w-48 bg-[#f5f5f5]" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-[#f5f5f5] p-8 text-sm font-bold uppercase tracking-[0.12em] text-[#737373] shadow-sm">
            No orders found yet.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => (
              <div
                key={order.id}
                className="bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
              >
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-lg font-black uppercase tracking-[0.08em]">
                    Order #{order.id}
                  </h2>

                  <span className="w-fit border border-black px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-[#232d64]">
                    {order.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm font-bold uppercase tracking-[0.08em] text-[#737373]">
                  <p>
                    Total:{" "}
                    <span className="text-black">${order.total}</span>
                  </p>

                  <p>Date: {new Date(order.date_created).toLocaleDateString()}</p>
                </div>

                <div className="mt-4 pt-2">
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] text-[#d93831]">
                    Items
                  </p>

                  <div className="space-y-1">
                    {order.line_items?.map((item: any) => (
                      <div
                        key={item.id}
                        className="flex justify-between gap-4 text-sm font-medium text-[#737373]"
                      >
                        <span>{item.name}</span>
                        <span>x {item.quantity}</span>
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
