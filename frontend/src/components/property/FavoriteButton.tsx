"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import {
  apiAddFavorite,
  apiListFavorites,
  apiRemoveFavorite,
} from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";
import { useAuthStore } from "@/src/store/auth-store";

export function FavoriteButton({ propertyId }: { propertyId: string }) {
  const user = useAuthStore((s) => s.user);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setIsFavorite(false);
      return;
    }
    const token = getAccessToken();
    if (!token) return;
    void apiListFavorites(token)
      .then((items) => setIsFavorite(items.some((p) => p.id === propertyId)))
      .catch(() => setIsFavorite(false));
  }, [user, propertyId]);

  async function toggle() {
    const token = getAccessToken();
    if (!token || !user) {
      window.location.href = "/login";
      return;
    }
    setLoading(true);
    try {
      if (isFavorite) {
        await apiRemoveFavorite(propertyId, token);
        setIsFavorite(false);
      } else {
        await apiAddFavorite(propertyId, token);
        setIsFavorite(true);
      }
    } catch {
      // ignore duplicate/conflict for now
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={() => void toggle()}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
        isFavorite
          ? "border-rose-200 bg-rose-50 text-rose-600"
          : "border-stone-200 bg-white text-stone-700 hover:text-rose-500"
      }`}
    >
      <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
      {isFavorite ? "Saved" : "Save"}
    </button>
  );
}
