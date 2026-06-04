import { NextResponse } from "next/server";

const WC_BASE =
  process.env.WC_BASE_URL ||
  "http://127.0.0.1/skillluckgo-wp/wp-json/wc/v3";

const CK = process.env.WC_CONSUMER_KEY!;
const CS = process.env.WC_CONSUMER_SECRET!;

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { error: "Missing userId" },
        { status: 400 }
      );
    }

    const res = await fetch(
      `${WC_BASE}/orders?customer=${userId}`,
      {
        method: "GET",
        headers: {
          Authorization:
            "Basic " + Buffer.from(`${CK}:${CS}`).toString("base64"),
        },
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch orders", data },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orders: data,
    });

  } catch (err) {
    return NextResponse.json(
      { error: "Server error", err },
      { status: 500 }
    );
  }
}