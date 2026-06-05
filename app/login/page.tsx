"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password || loading) return;

    try {
      setLoading(true);
      await login(email, password);
      router.push("/cart");
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6 pt-[92px] text-black">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-white p-8 shadow-sm">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
          Account
        </p>
        <h1 className="mb-6 text-3xl font-black uppercase tracking-[0.06em]">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full border border-[#e5e7eb] bg-[#f5f5f5] px-4 py-3 text-sm font-bold text-black placeholder:text-[#737373] focus:border-black focus:outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full border border-[#e5e7eb] bg-[#f5f5f5] px-4 py-3 text-sm font-bold text-black placeholder:text-[#737373] focus:border-black focus:outline-none"
        />

        <button
          type="submit"
          disabled={loading || !email || !password}
          className="slg-btn slg-btn-dark w-full py-3 text-xs font-black uppercase tracking-[0.16em]"
        >
          {loading && <span className="slg-spinner" aria-hidden="true" />}
          {loading ? "Logging In..." : "Login"}
        </button>
      </form>
    </div>
  );
}
