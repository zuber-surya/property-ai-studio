"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { apiCreateLead } from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";
import { useAuthStore } from "@/src/store/auth-store";

export function LeadCaptureForm({ propertyId }: { propertyId: string }) {
  const user = useAuthStore((s) => s.user);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const token = getAccessToken();
    if (!token) {
      setError("Please sign in to submit an inquiry.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await apiCreateLead(
        {
          name,
          email,
          phone: phone || undefined,
          message: message || undefined,
          property_id: propertyId,
        },
        token
      );
      setSuccess(true);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send inquiry");
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <p className="text-sm text-stone-600">
        <Link href="/login" className="font-semibold underline">
          Sign in
        </Link>{" "}
        to send an inquiry about this property.
      </p>
    );
  }

  if (success) {
    return (
      <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
        Inquiry sent. An agent will follow up soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        required
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-stone-900"
      />
      <input
        required
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-stone-900"
      />
      <input
        placeholder="Phone (optional)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-stone-900"
      />
      <textarea
        rows={3}
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-stone-900"
      />
      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-stone-900 py-2.5 text-sm font-bold text-white hover:bg-stone-800 disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}
