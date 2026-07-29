"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bed,
  Bath,
  Square,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { apiGetProperty, type Property } from "@/src/lib/api";
import { LeadCaptureForm } from "@/src/components/property/LeadCaptureForm";
import { FavoriteButton } from "@/src/components/property/FavoriteButton";

export function PropertyDetailsView({ propertyId }: { propertyId: string }) {
  const [property, setProperty] = useState<Property | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setLoading(true);
    void apiGetProperty(propertyId)
      .then((p) => {
        setProperty(p);
        setError(null);
      })
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Property not found")
      )
      .finally(() => setLoading(false));
  }, [propertyId]);

  const gallery = useMemo(() => {
    if (!property) return [];
    const urls = (property.property_images || []).map((i) => i.url);
    if (urls.length === 0 && property.image) return [property.image];
    if (property.image && !urls.includes(property.image)) {
      return [property.image, ...urls];
    }
    return urls;
  }, [property]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-stone-500">
        Loading property…
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-16 text-center">
        <p className="text-rose-700">{error || "Property not found"}</p>
        <Link
          href="/properties"
          className="inline-flex items-center gap-1 text-sm font-bold text-stone-800 underline"
        >
          <ChevronLeft className="h-4 w-4" /> Back to properties
        </Link>
      </div>
    );
  }

  const nextImage = () =>
    setActiveImageIndex((i) => (i + 1) % Math.max(gallery.length, 1));
  const prevImage = () =>
    setActiveImageIndex(
      (i) => (i - 1 + Math.max(gallery.length, 1)) % Math.max(gallery.length, 1)
    );

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/properties"
        className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-stone-700 shadow-xs hover:text-stone-900"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Properties
      </Link>
      <div className="flex justify-end">
        <FavoriteButton propertyId={property.id} />
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gallery[activeImageIndex] || property.image}
          alt={property.title}
          className="aspect-[16/9] w-full object-cover"
        />
        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-2 w-2 rounded-full ${
                    idx === activeImageIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {gallery.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {gallery.map((url, idx) => (
            <button
              key={`${url}-${idx}`}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 ${
                idx === activeImageIndex
                  ? "border-stone-900"
                  : "border-transparent"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
              {property.property_type}
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-stone-900">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-1 text-sm text-stone-600">
              <MapPin className="h-4 w-4" />
              {property.address}, {property.city}, {property.state}
            </p>
            <p className="mt-4 text-3xl font-black text-stone-900">
              {property.price_display || `$${property.price.toLocaleString()}`}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 rounded-2xl border border-stone-200 bg-white p-4 text-sm font-semibold text-stone-700">
            <span className="inline-flex items-center gap-1.5">
              <Bed className="h-4 w-4" /> {property.bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-4 w-4" /> {property.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Square className="h-4 w-4" />{" "}
              {property.sqft_display || `${property.sqft.toLocaleString()} sqft`}
            </span>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <h2 className="text-lg font-bold text-stone-900">Description</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-stone-600">
              {property.description}
            </p>
          </div>

          {(property.property_amenities?.length || 0) > 0 && (
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <h2 className="text-lg font-bold text-stone-900">Amenities</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {property.property_amenities!.map((a) => (
                  <li
                    key={a.id}
                    className="inline-flex items-center gap-2 text-sm text-stone-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {a.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(property.nearby_landmarks?.length || 0) > 0 && (
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <h2 className="text-lg font-bold text-stone-900">Nearby</h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-700">
                {property.nearby_landmarks!.map((l) => (
                  <li
                    key={l.id}
                    className="flex items-center justify-between border-b border-stone-100 py-2 last:border-0"
                  >
                    <span>
                      <span className="font-semibold">{l.name}</span>
                      <span className="ml-2 text-xs uppercase text-stone-400">
                        {l.category}
                      </span>
                    </span>
                    <span className="text-stone-500">{l.distance}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-stone-900">Inquire</h2>
            <p className="mt-1 text-sm text-stone-500">
              Send a message about this listing.
            </p>
            <div className="mt-4">
              <LeadCaptureForm propertyId={property.id} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
