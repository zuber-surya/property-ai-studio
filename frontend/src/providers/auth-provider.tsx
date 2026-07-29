"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/src/store/auth-store";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useAuthStore((s) => s.hydrate);
  const refreshSession = useAuthStore((s) => s.refreshSession);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    const id = window.setInterval(() => {
      void refreshSession();
    }, 1000 * 60 * 10);
    return () => window.clearInterval(id);
  }, [refreshSession]);

  return <>{children}</>;
}
