"use client";

import { useEffect, useState } from "react";
import {
  apiListUsers,
  apiUpdateUser,
  type AdminUser,
} from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";
import { useAuthStore } from "@/src/store/auth-store";

export function AdminUsersView() {
  const me = useAuthStore((s) => s.user);
  const [items, setItems] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const token = getAccessToken();
    if (!token) return;
    setLoading(true);
    try {
      setItems(await apiListUsers(token));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function update(
    id: string,
    data: Partial<Pick<AdminUser, "role" | "is_active">>
  ) {
    const token = getAccessToken();
    if (!token) return;
    try {
      await apiUpdateUser(id, data, token);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Users</h1>
        <p className="text-sm text-slate-500">
          Manage roles and account status ({items.length} users)
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            ) : (
              items.map((u) => {
                const isSelf = me?.id === u.id;
                return (
                  <tr key={u.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {u.email}
                      {isSelf && (
                        <span className="ml-2 text-xs text-slate-400">(you)</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        disabled={isSelf}
                        onChange={(e) => {
                          const role = e.target.value as AdminUser["role"];
                          if (
                            role !== u.role &&
                            window.confirm(
                              `Change ${u.email} role to ${role}?`
                            )
                          ) {
                            void update(u.id, { role });
                          } else {
                            e.target.value = u.role;
                          }
                        }}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold disabled:opacity-50"
                      >
                        <option value="admin">admin</option>
                        <option value="customer">customer</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={isSelf}
                        onClick={() => {
                          const next = !u.is_active;
                          if (
                            window.confirm(
                              `${next ? "Activate" : "Deactivate"} ${u.email}?`
                            )
                          ) {
                            void update(u.id, { is_active: next });
                          }
                        }}
                        className={`rounded-lg px-2 py-1 text-xs font-bold disabled:opacity-50 ${
                          u.is_active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {u.is_active ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
