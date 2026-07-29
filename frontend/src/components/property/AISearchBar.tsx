"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { apiAISearch, type Property } from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";
import { useAuthStore } from "@/src/store/auth-store";

interface Props {
  onResults: (properties: Property[], meta: { intent?: string; fallback: boolean; message?: string }) => void;
  onError: (message: string) => void;
}

export function AISearchBar({ onResults, onError }: Props) {
  const user = useAuthStore((s) => s.user);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    const token = getAccessToken();
    if (!token || !user) {
      onError("Sign in to use AI search.");
      return;
    }
    setLoading(true);
    try {
      const result = await apiAISearch(query.trim(), token);
      onResults(result.properties, {
        intent: result.extractedIntent || undefined,
        fallback: result.fallback,
        message: result.message || undefined,
      });
    } catch (err) {
      onError(err instanceof Error ? err.message : "AI search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-2 rounded-xl bg-stone-50 px-3 py-2">
        <Sparkles className="h-4 w-4 text-emerald-600" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Try: "3 bed home in Miami under 2M with a pool"'
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-stone-800 disabled:opacity-60"
      >
        {loading ? "Searching…" : "AI Search"}
      </button>
      {!user && (
        <p className="text-xs text-stone-500 sm:hidden">
          <Link href="/login" className="underline">
            Sign in
          </Link>{" "}
          required for AI search
        </p>
      )}
    </form>
  );
}
