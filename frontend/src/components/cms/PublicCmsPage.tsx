"use client";

import { useEffect, useState } from "react";
import { apiGetPublicPage, type CmsPage } from "@/src/lib/api";

export function PublicCmsPage({ slug }: { slug: string }) {
  const [page, setPage] = useState<CmsPage | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiGetPublicPage(slug)
      .then(setPage)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Page not found")
      );
  }, [slug]);

  if (error) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-2xl font-bold text-stone-900">Page unavailable</h1>
        <p className="mt-2 text-stone-600">{error}</p>
        <p className="mt-4 text-sm text-stone-500">
          Publish this page from Admin → CMS (slug: {slug}).
        </p>
      </section>
    );
  }

  if (!page) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="text-stone-500">Loading…</p>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">
        {page.title}
      </h1>
      <div className="prose prose-stone mt-8 whitespace-pre-wrap text-stone-700">
        {page.body}
      </div>
    </article>
  );
}
