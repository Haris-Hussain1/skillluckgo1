import { NextResponse } from "next/server";

function getWordPressUrl() {
  const baseUrl =
    process.env.WP_BASE_URL ||
    process.env.WC_BASE_URL ||
    process.env.NEXT_PUBLIC_WC_URL ||
    "http://localhost/skillluckgo-wp";

  return baseUrl
    .replace(/\/wp-json\/wc\/v3\/?$/, "")
    .replace(/\/wc\/v3\/?$/, "")
    .replace(/\/$/, "");
}

const WP_URL = getWordPressUrl();

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();
    const login = username || email;

    if (!login || !password) {
      return NextResponse.json(
        { error: "Missing credentials" },
        { status: 400 }
      );
    }

    const res = await fetch(`${WP_URL}/wp-json/jwt-auth/v1/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: login,
        password,
      }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        {
          error: "Login failed",
          details: data,
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      token: data.token,
      user_email: data.user_email,
      user_display_name: data.user_display_name,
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
