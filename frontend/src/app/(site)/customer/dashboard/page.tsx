"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RequireAuth } from "@/src/components/auth/RequireAuth";
import { PropertyCard } from "@/src/components/property/PropertyCard";
import { apiListFavorites, type Property } from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";

function FavoritesContent() {
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;
    void apiListFavorites(token)
      .then(setItems)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-stone-900">Saved properties</h1>
      <p className="mt-2 text-stone-600">Your favorites list.</p>

      {error && (
        <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mt-8 text-stone-500">Loading…</p>
      ) : items.length === 0 ? (
        <p className="mt-8 text-stone-500">
          No saved properties yet.{" "}
          <Link href="/properties" className="font-semibold underline">
            Browse listings
          </Link>
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function CustomerDashboardPage() {
  return (
    <RequireAuth roles={["customer", "admin"]}>
      <FavoritesContent />
    </RequireAuth>
  );
}
