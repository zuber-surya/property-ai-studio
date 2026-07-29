import Link from "next/link";
import { SiteHeader } from "@/src/components/layout/SiteHeader";
import { AdminSidebar } from "@/src/components/layout/AdminSidebar";
import { RequireAuth } from "@/src/components/auth/RequireAuth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth roles={["admin"]}>
      <div className="min-h-screen bg-white text-stone-900">
        <SiteHeader />
        <div className="flex">
          <AdminSidebar />
          <div className="min-w-0 flex-1">
            <div className="border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs text-slate-500 sm:px-6">
              Admin console ·{" "}
              <Link
                href="/"
                className="font-semibold text-blue-600 hover:underline"
              >
                Back to site
              </Link>
            </div>
            <div className="p-4 sm:p-6 lg:p-8">{children}</div>
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
