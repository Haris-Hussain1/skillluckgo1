import { NextResponse } from "next/server";

const WP_URL =
  process.env.WC_BASE_URL?.replace("/wc/v3", "") ||
  "http://127.0.0.1/skillluckgo-wp";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const res = await fetch(`${WP_URL}/wp-json/jwt-auth/v1/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || "Login failed" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      token: data.token,
      user: {
        id: data.user_id,
        name: data.user_display_name,
        email: data.user_email,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}