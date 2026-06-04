import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createUser, findUserByEmail } from "@/lib/users";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, password } = body;

  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "Missing fields" },
      { status: 400 }
    );
  }

  const existing = findUserByEmail(email);

  if (existing) {
    return NextResponse.json(
      { error: "User already exists" },
      { status: 400 }
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = createUser({
    id: Date.now().toString(),
    name,
    email,
    password: hashedPassword,
  });

  return NextResponse.json({
    message: "User created",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
}