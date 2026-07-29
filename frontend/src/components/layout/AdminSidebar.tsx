"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Building2,
  Users,
  Briefcase,
  UserCheck,
  Bot,
  Edit3,
  BarChart3,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export const ADMIN_MENU_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/admin/properties", label: "Properties", icon: Building2 },
  { href: "/admin/leads", label: "Leads", icon: UserCheck },
  { href: "/admin/agents", label: "Agents", icon: Briefcase },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/ai-config", label: "AI Configuration", icon: Bot },
  { href: "/admin/cms", label: "CMS", icon: Edit3 },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/notifications", label: "Notification Rules", icon: Bell },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`min-h-[calc(100vh-4rem)] shrink-0 border-r border-slate-200/80 bg-[#f8f9fd] p-3 font-sans transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      <div
        className={`mb-4 flex items-center border-b border-slate-200/60 pb-3 ${
          isCollapsed ? "justify-center" : "justify-between px-2"
        }`}
      >
        {!isCollapsed && (
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Navigation
          </span>
        )}
        <button
          type="button"
          onClick={() => setIsCollapsed((v) => !v)}
          className="flex items-center justify-center rounded-xl border border-transparent p-2 text-slate-500 transition-all hover:border-slate-300/80 hover:bg-slate-200/70 hover:text-slate-900"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="h-5 w-5 text-blue-600" />
          ) : (
            <PanelLeftClose className="h-5 w-5 text-slate-500" />
          )}
        </button>
      </div>

      <div className="space-y-1.5">
        {ADMIN_MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`group flex w-full items-center gap-3.5 rounded-xl text-left text-sm font-bold transition-all duration-200 ${
                isCollapsed ? "justify-center p-3.5" : "px-4 py-3"
              } ${
                active
                  ? "bg-[#0052cc] text-white shadow-md shadow-blue-500/15"
                  : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 transition-transform ${
                  active
                    ? "scale-105 text-white"
                    : "text-slate-500 group-hover:scale-105 group-hover:text-slate-900"
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
