"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import {
  apiListNotifications,
  apiMarkAllNotificationsRead,
  apiMarkNotificationRead,
  type AppNotification,
} from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";
import { useAuthStore } from "@/src/store/auth-store";

export function NotificationsDropdown() {
  const user = useAuthStore((s) => s.user);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<AppNotification[]>([]);

  async function load() {
    const token = getAccessToken();
    if (!token || !user) return;
    try {
      setItems(await apiListNotifications(token));
    } catch {
      setItems([]);
    }
  }

  useEffect(() => {
    void load();
  }, [user]);

  if (!user) return null;

  const unread = items.filter((n) => !n.read).length;

  async function markRead(id: string) {
    const token = getAccessToken();
    if (!token) return;
    await apiMarkNotificationRead(id, token);
    await load();
  }

  async function markAll() {
    const token = getAccessToken();
    if (!token) return;
    await apiMarkAllNotificationsRead(token);
    await load();
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          void load();
        }}
        className="relative rounded-lg p-2 text-stone-600 hover:bg-stone-50 hover:text-stone-900"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-stone-100 px-3 py-2">
            <p className="text-sm font-bold text-stone-900">Notifications</p>
            <button
              type="button"
              onClick={() => void markAll()}
              className="text-xs font-semibold text-stone-500 hover:text-stone-900"
            >
              Mark all read
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {items.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-stone-500">
                No notifications yet.
              </p>
            ) : (
              items.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => void markRead(n.id)}
                  className={`block w-full border-b border-stone-50 px-3 py-3 text-left hover:bg-stone-50 ${
                    n.read ? "opacity-70" : ""
                  }`}
                >
                  <p className="text-sm font-semibold text-stone-900">{n.title}</p>
                  <p className="mt-0.5 text-xs text-stone-600">{n.message}</p>
                  {n.type === "lead" && (
                    <Link
                      href="/admin/leads"
                      className="mt-1 inline-block text-[11px] font-bold text-blue-600"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View leads
                    </Link>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
