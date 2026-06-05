"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name || !email || !password || loading) return;

    try {
      setLoading(true);
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        alert("Account created!");
        router.push("/login");
      } else {
        alert("Error creating account");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6 pt-[92px] text-black">
      <form onSubmit={handleSignup} className="w-full max-w-md bg-white p-8 shadow-sm">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d93831]">
          Account
        </p>
        <h1 className="mb-6 text-3xl font-black uppercase tracking-[0.06em]">
          Sign Up
        </h1>

        <input
          className="mb-3 w-full border border-[#e5e7eb] bg-[#f5f5f5] p-3 text-sm font-bold placeholder:text-[#737373] focus:border-black focus:outline-none"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="mb-3 w-full border border-[#e5e7eb] bg-[#f5f5f5] p-3 text-sm font-bold placeholder:text-[#737373] focus:border-black focus:outline-none"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="mb-6 w-full border border-[#e5e7eb] bg-[#f5f5f5] p-3 text-sm font-bold placeholder:text-[#737373] focus:border-black focus:outline-none"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading || !name || !email || !password}
          className="slg-btn slg-btn-dark w-full py-3 text-xs font-black uppercase tracking-[0.16em]"
        >
          {loading && <span className="slg-spinner" aria-hidden="true" />}
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </div>
  );
}
