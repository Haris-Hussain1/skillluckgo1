"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (!email || !name) return;

    login({
      name,
      email,
    });

    router.push("/cart");
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 px-4 py-3 bg-black border border-white/10 rounded"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-6 px-4 py-3 bg-black border border-white/10 rounded"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-white text-black py-3 font-semibold rounded"
        >
          Login
        </button>

      </div>
    </div>
  );
}