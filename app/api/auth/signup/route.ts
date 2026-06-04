import { NextResponse } from "next/server";

const WP_URL =
  process.env.WC_BASE_URL?.replace("/wc/v3", "") ||
  "http://127.0.0.1/skillluckgo-wp";

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();

    const res = await fetch(`${WP_URL}/wp-json/wp/v2/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " +
          Buffer.from("admin:app-password").toString("base64"),
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || "Signup failed" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      user: data,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}