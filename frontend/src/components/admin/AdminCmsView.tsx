"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  apiCreateCmsPage,
  apiDeleteCmsPage,
  apiListCmsPages,
  apiUpdateCmsPage,
  type CmsPage,
} from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";

const EMPTY = { slug: "", title: "", body: "", published: false };

export function AdminCmsView() {
  const [items, setItems] = useState<CmsPage[]>([]);
  const [editing, setEditing] = useState<CmsPage | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const token = getAccessToken();
    if (!token) return;
    setLoading(true);
    try {
      setItems(await apiListCmsPages(token));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load pages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  function startCreate() {
    setEditing(null);
    setForm(EMPTY);
  }

  function startEdit(page: CmsPage) {
    setEditing(page);
    setForm({
      slug: page.slug,
      title: page.title,
      body: page.body,
      published: page.published,
    });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const token = getAccessToken();
    if (!token) return;
    try {
      if (editing) {
        await apiUpdateCmsPage(editing.id, form, token);
      } else {
        await apiCreateCmsPage(form, token);
      }
      startCreate();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  }

  async function onDelete(id: string) {
    const token = getAccessToken();
    if (!token) return;
    if (!window.confirm("Delete this page?")) return;
    await apiDeleteCmsPage(id, token);
    if (editing?.id === id) startCreate();
    await load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">CMS</h1>
        <p className="text-sm text-slate-500">
          Manage static pages (About, Contact, Legal)
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-bold text-slate-900">Pages</p>
            <button
              type="button"
              onClick={startCreate}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              + New
            </button>
          </div>
          {loading ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500">
              Loading…
            </p>
          ) : items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500">
              No pages yet. Create About / Contact to get started.
            </p>
          ) : (
            <ul>
              {items.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between border-t border-slate-50 px-4 py-3"
                >
                  <button
                    type="button"
                    onClick={() => startEdit(p)}
                    className="text-left"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      /pages/{p.slug} · {p.published ? "Published" : "Draft"}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => void onDelete(p.id)}
                    className="text-xs font-semibold text-rose-600"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5"
        >
          <h2 className="text-sm font-bold text-slate-900">
            {editing ? "Edit page" : "New page"}
          </h2>
          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700">Slug</span>
            <input
              required
              value={form.slug}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""),
                }))
              }
              placeholder="about"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700">Title</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700">Body</span>
            <textarea
              required
              rows={10}
              value={form.body}
              onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) =>
                setForm((f) => ({ ...f, published: e.target.checked }))
              }
            />
            Published
          </label>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
          >
            {editing ? "Save changes" : "Create page"}
          </button>
        </form>
      </div>
    </div>
  );
}
