"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, Building2, Users, Inbox } from "lucide-react";
import { apiAdminStats, type AdminStats } from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";

export function AdminDashboardView() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;
    apiAdminStats(token)
      .then(setStats)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Failed to load stats")
      );
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-sm text-slate-500">
          System health and inventory snapshot
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      {!stats ? (
        <p className="text-sm text-slate-500">Loading health…</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={<Activity className="h-4 w-4" />}
              label="API status"
              value={stats.status}
              hint={`DB ${stats.database} · v${stats.version}`}
            />
            <StatCard
              icon={<Users className="h-4 w-4" />}
              label="Users"
              value={String(stats.users)}
              href="/admin/users"
            />
            <StatCard
              icon={<Building2 className="h-4 w-4" />}
              label="Properties"
              value={String(stats.properties)}
              href="/admin/properties"
            />
            <StatCard
              icon={<Inbox className="h-4 w-4" />}
              label="Leads"
              value={String(stats.leads)}
              hint={`${stats.unread_notifications} unread alerts`}
              href="/admin/leads"
            />
          </div>
          <p className="text-xs text-slate-400">
            Last checked {new Date(stats.timestamp).toLocaleString()}
          </p>
        </>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint?: string;
  href?: string;
}) {
  const inner = (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300">
      <div className="mb-3 flex items-center gap-2 text-slate-500">
        {icon}
        <span className="text-xs font-bold uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-2xl font-bold capitalize text-slate-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}
