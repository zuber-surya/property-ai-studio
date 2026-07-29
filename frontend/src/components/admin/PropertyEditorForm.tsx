"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import {
  apiCreateProperty,
  apiGetProperty,
  apiUpdateProperty,
  type PropertyCreateInput,
} from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";

const PROPERTY_TYPES = ["Residential", "Commercial", "Industrial", "Land"];

const emptyForm: PropertyCreateInput = {
  title: "",
  price: 0,
  address: "",
  city: "",
  state: "",
  location_tag: "",
  bedrooms: 1,
  bathrooms: 1,
  sqft: 1000,
  image:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  property_type: "Residential",
  description: "",
  featured: false,
  floor_plan_available: false,
};

export function PropertyEditorForm({ propertyId }: { propertyId?: string }) {
  const router = useRouter();
  const isEdit = Boolean(propertyId);
  const [form, setForm] = useState<PropertyCreateInput>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!propertyId) return;
    const token = getAccessToken();
    void apiGetProperty(propertyId, token)
      .then((p) => {
        setForm({
          title: p.title,
          price: p.price,
          address: p.address,
          city: p.city,
          state: p.state,
          location_tag: p.location_tag,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          sqft: p.sqft,
          image: p.image,
          property_type: p.property_type,
          description: p.description,
          featured: p.featured,
          floor_plan_available: p.floor_plan_available,
          estimated_monthly: p.estimated_monthly ?? undefined,
          lat: p.lat ?? undefined,
          lng: p.lng ?? undefined,
        });
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"));
  }, [propertyId]);

  function update<K extends keyof PropertyCreateInput>(
    key: K,
    value: PropertyCreateInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const token = getAccessToken();
    if (!token) {
      setError("Not authenticated");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (isEdit && propertyId) {
        await apiUpdateProperty(propertyId, form, token);
      } else {
        await apiCreateProperty(form, token);
      }
      router.push("/admin/properties");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push("/admin/properties")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to properties
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0052cc] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {loading ? "Saving…" : isEdit ? "Update listing" : "Create listing"}
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">
          {isEdit ? "Edit property" : "New property"}
        </h1>

        {error && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}

        <label className="block space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">Title</span>
          <input
            required
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">Price</span>
            <input
              type="number"
              required
              min={1}
              value={form.price || ""}
              onChange={(e) => update("price", Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">Type</span>
            <select
              value={form.property_type}
              onChange={(e) => update("property_type", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">Beds</span>
            <input
              type="number"
              min={0}
              required
              value={form.bedrooms}
              onChange={(e) => update("bedrooms", Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">Baths</span>
            <input
              type="number"
              min={0}
              step={0.5}
              required
              value={form.bathrooms}
              onChange={(e) => update("bathrooms", Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">Sqft</span>
            <input
              type="number"
              min={1}
              required
              value={form.sqft}
              onChange={(e) => update("sqft", Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">Address</span>
          <input
            required
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">City</span>
            <input
              required
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">State</span>
            <input
              required
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-bold uppercase text-slate-500">
              Location tag
            </span>
            <input
              required
              value={form.location_tag}
              onChange={(e) => update("location_tag", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">
            Cover image URL
          </span>
          <input
            required
            value={form.image}
            onChange={(e) => update("image", e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">
            Description
          </span>
          <textarea
            required
            rows={5}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>

        <div className="flex flex-wrap gap-4">
          <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => update("featured", e.target.checked)}
            />
            Featured
          </label>
          <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.floor_plan_available}
              onChange={(e) => update("floor_plan_available", e.target.checked)}
            />
            Floor plan available
          </label>
        </div>
      </div>
    </form>
  );
}
