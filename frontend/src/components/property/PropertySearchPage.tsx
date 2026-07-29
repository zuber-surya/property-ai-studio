"use client";

import { useEffect, useState } from "react";
import { RotateCcw, SlidersHorizontal, Search } from "lucide-react";
import { apiListProperties, type Property } from "@/src/lib/api";
import { PropertyCard } from "@/src/components/property/PropertyCard";
import { AISearchBar } from "@/src/components/property/AISearchBar";

const PROPERTY_TYPES = ["Residential", "Commercial", "Industrial", "Land"];

export function PropertySearchPage() {
  const [items, setItems] = useState<Property[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [aiMeta, setAiMeta] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [bedrooms, setBedrooms] = useState<number | "">("");
  const [bathrooms, setBathrooms] = useState<number | "">("");
  const [priceMin, setPriceMin] = useState<number | "">("");
  const [priceMax, setPriceMax] = useState<number | "">("");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">(
    "newest"
  );

  async function load() {
    setLoading(true);
    setError(null);
    setAiMeta(null);
    try {
      const data = await apiListProperties({
        skip: 0,
        limit: 24,
        q: q || undefined,
        location: location || undefined,
        property_type: propertyType || undefined,
        bedrooms: bedrooms === "" ? undefined : Number(bedrooms),
        bathrooms: bathrooms === "" ? undefined : Number(bathrooms),
        price_min: priceMin === "" ? undefined : Number(priceMin),
        price_max: priceMax === "" ? undefined : Number(priceMax),
        sort_by: sortBy,
      });
      setItems(data.items);
      setTotal(data.total);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // initial load only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetFilters() {
    setQ("");
    setLocation("");
    setPropertyType("");
    setBedrooms("");
    setBathrooms("");
    setPriceMin("");
    setPriceMax("");
    setSortBy("newest");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">
            Find your next property
          </h1>
          <p className="text-stone-600">
            Filter by location, price, bedrooms, and property type — or describe
            what you want in plain English.
          </p>
        </div>
        <AISearchBar
          onResults={(properties, meta) => {
            setItems(properties);
            setTotal(properties.length);
            setError(null);
            setAiMeta(
              meta.message ||
                (meta.intent
                  ? `AI understood: ${meta.intent}${meta.fallback ? " (fallback)" : ""}`
                  : meta.fallback
                    ? "Keyword fallback search"
                    : "AI search results")
            );
          }}
          onError={(message) => {
            setError(message);
            setAiMeta(null);
          }}
        />
        {aiMeta && (
          <p className="text-sm text-emerald-700">{aiMeta}</p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit space-y-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-stone-700" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                Filters
              </h3>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-stone-900"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-stone-800">Search</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Title, description…"
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-stone-900"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-stone-800">Location</span>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, state, tag…"
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-stone-900"
            />
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-stone-800">Property type</span>
            <div className="grid grid-cols-2 gap-2">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setPropertyType((prev) => (prev === type ? "" : type))
                  }
                  className={`rounded-lg px-2 py-2 text-[11px] font-bold ${
                    propertyType === type
                      ? "bg-stone-900 text-white"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-stone-800">Bedrooms (min)</span>
              <select
                value={bedrooms}
                onChange={(e) =>
                  setBedrooms(e.target.value === "" ? "" : Number(e.target.value))
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-stone-900"
              >
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}+
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-stone-800">Bathrooms (min)</span>
              <select
                value={bathrooms}
                onChange={(e) =>
                  setBathrooms(e.target.value === "" ? "" : Number(e.target.value))
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-stone-900"
              >
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}+
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-stone-800">Min price</span>
              <input
                type="number"
                min={0}
                value={priceMin}
                onChange={(e) =>
                  setPriceMin(e.target.value === "" ? "" : Number(e.target.value))
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-stone-900"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-stone-800">Max price</span>
              <input
                type="number"
                min={0}
                value={priceMax}
                onChange={(e) =>
                  setPriceMax(e.target.value === "" ? "" : Number(e.target.value))
                }
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-stone-900"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-2.5 text-sm font-bold text-white hover:bg-stone-800"
          >
            <Search className="h-4 w-4" />
            Apply filters
          </button>
        </aside>

        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-stone-600">
              <span className="font-bold text-stone-900">{total}</span> properties
            </p>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as typeof sortBy);
              }}
              onBlur={() => void load()}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-stone-900"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          )}

          {loading ? (
            <p className="py-16 text-center text-stone-500">Loading properties…</p>
          ) : items.length === 0 ? (
            <p className="py-16 text-center text-stone-500">
              No properties match your filters.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
