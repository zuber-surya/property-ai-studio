"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Building2, Lock, Mail, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/src/store/auth-store";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    clearError();
    try {
      const user = await login(email.trim(), password);
      const next = searchParams.get("next");
      if (next) {
        router.replace(next);
        return;
      }
      router.replace(
        user.role === "admin" ? "/admin/dashboard" : "/customer/dashboard"
      );
    } catch {
      // error already in store
    }
  }

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-stone-800 bg-white shadow-2xl">
      <div className="space-y-2 border-b border-stone-800 bg-stone-950 p-6 text-center text-white">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 shadow-lg">
          <Building2 className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-black tracking-tight">Sign in</h2>
        <p className="text-xs text-stone-400">
          Use your Property AI Studio account
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 p-6">
        <label className="block space-y-1.5 text-left">
          <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
            Email
          </span>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-3 text-sm outline-none ring-stone-900 focus:bg-white focus:ring-2"
              placeholder="you@example.com"
            />
          </div>
        </label>

        <label className="block space-y-1.5 text-left">
          <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
            Password
          </span>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-3 text-sm outline-none ring-stone-900 focus:bg-white focus:ring-2"
              placeholder="••••••••"
            />
          </div>
        </label>

        {error && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-sm font-bold text-white hover:bg-stone-800 disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="text-center text-sm text-stone-600">
          No account?{" "}
          <Link href="/register" className="font-semibold text-stone-900 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
