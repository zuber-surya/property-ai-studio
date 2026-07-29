"use client";

import Link from "next/link";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import type { Property } from "@/src/lib/api";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all duration-300 hover:border-stone-300 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {property.featured && (
          <div className="absolute left-3 top-3 rounded-full bg-amber-500/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Featured
          </div>
        )}
        <div className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-stone-800 shadow-xs backdrop-blur-md">
          {property.property_type}
        </div>
      </div>

      <div className="flex flex-grow flex-col justify-between p-5">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black tracking-tight text-stone-900">
              {property.price_display || `$${property.price.toLocaleString()}`}
            </span>
            {property.estimated_monthly != null && (
              <span className="text-xs text-stone-500">
                (~${property.estimated_monthly.toLocaleString()}/mo)
              </span>
            )}
          </div>
          <h3 className="mt-1 line-clamp-1 text-base font-bold text-stone-800">
            {property.title}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
            <MapPin className="h-3.5 w-3.5" />
            {property.location_tag || `${property.city}, ${property.state}`}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-stone-100 pt-3 text-xs font-semibold text-stone-600">
          <span className="inline-flex items-center gap-1">
            <Bed className="h-3.5 w-3.5" />
            {property.bedrooms}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath className="h-3.5 w-3.5" />
            {property.bathrooms}
          </span>
          <span className="inline-flex items-center gap-1">
            <Square className="h-3.5 w-3.5" />
            {property.sqft_display || `${property.sqft.toLocaleString()} sqft`}
          </span>
        </div>
      </div>
    </Link>
  );
}
