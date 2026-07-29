"use client";

import { useEffect, useState } from "react";
import {
  apiListNotifications,
  apiMarkAllNotificationsRead,
  apiMarkNotificationRead,
  type AppNotification,
} from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";

export default function Page() {
  const [items, setItems] = useState<AppNotification[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const token = getAccessToken();
    if (!token) return;
    try {
      setItems(await apiListNotifications(token));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500">In-app alerts for your account</p>
        </div>
        <button
          type="button"
          onClick={async () => {
            const token = getAccessToken();
            if (!token) return;
            await apiMarkAllNotificationsRead(token);
            await load();
          }}
          className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white"
        >
          Mark all read
        </button>
      </div>

      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {items.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-slate-500">
            No notifications.
          </p>
        ) : (
          items.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={async () => {
                const token = getAccessToken();
                if (!token || n.read) return;
                await apiMarkNotificationRead(n.id, token);
                await load();
              }}
              className={`block w-full px-4 py-4 text-left hover:bg-slate-50 ${
                n.read ? "opacity-60" : ""
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">{n.title}</p>
              <p className="mt-1 text-sm text-slate-600">{n.message}</p>
              <p className="mt-1 text-xs text-slate-400">
                {new Date(n.created_at).toLocaleString()}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
