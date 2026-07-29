import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
        Property AI Studio
      </h1>
      <p className="max-w-2xl text-lg text-stone-600">
        AI-powered real estate search and CRM for buyers, agents, and
        administrators.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/properties"
          className="rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
        >
          Browse properties
        </Link>
        <Link
          href="/login"
          className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
        >
          Sign in
        </Link>
      </div>
    </section>
  );
}
