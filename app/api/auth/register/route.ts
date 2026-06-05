import { NextResponse } from "next/server";

function getWooUrl() {
  const base =
    process.env.WC_BASE_URL ||
    process.env.NEXT_PUBLIC_WC_URL ||
    "http://localhost/skillluckgo-wp";

  return base
    .replace(/\/wp-json\/wc\/v3\/?$/, "")
    .replace(/\/wc\/v3\/?$/, "")
    .replace(/\/$/, "");
}

function getWooAuth() {
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;

  if (!key || !secret) return null;

  return Buffer.from(`${key}:${secret}`).toString("base64");
}

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    const auth = getWooAuth();

    if (!auth) {
      return NextResponse.json(
        {
          error: "Missing WooCommerce credentials",
          details:
            "Set WC_CONSUMER_KEY and WC_CONSUMER_SECRET in .env.local",
        },
        { status: 500 }
      );
    }

    const endpoint = `${getWooUrl()}/wp-json/wc/v3/customers`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + auth,
      },
      body: JSON.stringify({
        email,
        username: name,
        password,
      }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        {
          error: "WooCommerce customer creation failed",
          details: data,
          status: res.status,
        },
        { status: res.status }
      );
    }

    return NextResponse.json({
      message: "User registered successfully",
      user: {
        id: data.id,
        email: data.email,
        username: data.username,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Server error",
        details: err.message,
      },
      { status: 500 }
    );
  }
}