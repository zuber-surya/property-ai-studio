import { Suspense } from "react";
import { LoginForm } from "@/src/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-stone-900 p-4 sm:p-6">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
      <Suspense fallback={<div className="text-stone-300">Loading…</div>}>
        <LoginForm />
      </Suspense>
    </section>
  );
}
