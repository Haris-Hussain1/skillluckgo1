import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/authMiddleware";

const WC_BASE =
  process.env.WC_BASE_URL ||
  "http://127.0.0.1/skillluckgo-wp/wp-json/wc/v3";

const CK = process.env.WC_CONSUMER_KEY!;
const CS = process.env.WC_CONSUMER_SECRET!;

export async function POST(req: Request) {
  try {
    // 🔐 AUTH CHECK
    const user = getUserFromRequest(req);

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { cart, isFirstOrder } = await req.json();

    if (!cart?.length) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    const line_items = cart.map((item: any) => ({
      product_id: item.id,
      quantity: item.qty,
    }));

    const payload = {
      payment_method: "cod",
      payment_method_title: "Cash on Delivery",
      set_paid: false,

      customer_id: user.id,

      billing: {
        first_name: user.name || "Guest",
        last_name: "User",
        email: user.email || "guest@example.com",
      },

      line_items,

      coupons: isFirstOrder ? [{ code: "FIRST40" }] : [],
    };

    const res = await fetch(`${WC_BASE}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${CK}:${CS}`).toString("base64"),
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: "WooCommerce order failed", details: data },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: data.id,
      total: data.total,
    });

  } catch (err) {
    return NextResponse.json(
      { error: "Server error", details: err },
      { status: 500 }
    );
  }
}