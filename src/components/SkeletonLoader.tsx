import React from 'react';

// Reusable Shimmer base element
export const SkeletonPulse: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse bg-stone-200/80 rounded-xl ${className}`} />
);

// Single Property Card Skeleton
export const PropertyCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs flex flex-col h-full animate-pulse">
      {/* Image Container Skeleton */}
      <div className="aspect-4/3 w-full bg-stone-200 relative">
        <div className="absolute top-3 left-3 w-20 h-6 bg-stone-300 rounded-full" />
        <div className="absolute top-3 right-3 w-8 h-8 bg-stone-300 rounded-full" />
        <div className="absolute bottom-3 left-3 w-28 h-7 bg-stone-900/40 rounded-xl" />
      </div>

      {/* Body Skeleton */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Tag & Title */}
          <div className="flex items-center justify-between">
            <div className="w-24 h-4 bg-stone-200 rounded-md" />
            <div className="w-12 h-4 bg-stone-200 rounded-md" />
          </div>
          <div className="w-4/5 h-6 bg-stone-200 rounded-lg" />
          <div className="w-2/3 h-4 bg-stone-100 rounded-md" />
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100">
          <div className="h-8 bg-stone-100 rounded-xl" />
          <div className="h-8 bg-stone-100 rounded-xl" />
          <div className="h-8 bg-stone-100 rounded-xl" />
        </div>

        {/* Footer Agent & CTA */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-stone-200" />
            <div className="space-y-1">
              <div className="w-20 h-3 bg-stone-200 rounded-sm" />
              <div className="w-14 h-2.5 bg-stone-100 rounded-sm" />
            </div>
          </div>
          <div className="w-24 h-9 bg-stone-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

// Grid of 6 Property Card Skeletons
export const PropertyGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <PropertyCardSkeleton key={idx} />
      ))}
    </div>
  );
};

// Dashboard KPI Stats Skeleton
export const DashboardStatsSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-24 h-4 bg-stone-200 rounded-md" />
            <div className="w-9 h-9 bg-stone-200 rounded-2xl" />
          </div>
          <div className="w-32 h-8 bg-stone-300 rounded-lg" />
          <div className="w-20 h-4 bg-stone-100 rounded-md" />
        </div>
      ))}
    </div>
  );
};

// Table Skeleton (for Properties, Leads, Agents, Users)
export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs animate-pulse">
      <div className="p-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
        <div className="w-36 h-5 bg-stone-200 rounded-md" />
        <div className="w-24 h-8 bg-stone-200 rounded-xl" />
      </div>
      <div className="divide-y divide-stone-100">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-stone-200 shrink-0" />
              <div className="space-y-2">
                <div className="w-48 h-4 bg-stone-200 rounded-md" />
                <div className="w-28 h-3 bg-stone-100 rounded-md" />
              </div>
            </div>
            <div className="hidden sm:block w-24 h-4 bg-stone-200 rounded-md" />
            <div className="w-20 h-6 bg-stone-200 rounded-full" />
            <div className="w-16 h-8 bg-stone-200 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
};

// Property Details Page Skeleton
export const PropertyDetailsSkeleton: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-pulse">
      {/* Top Header & Breadcrumb */}
      <div className="space-y-3">
        <div className="w-32 h-4 bg-stone-200 rounded-md" />
        <div className="w-3/4 h-8 bg-stone-300 rounded-xl" />
        <div className="w-1/2 h-5 bg-stone-200 rounded-md" />
      </div>

      {/* Main Image Banner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[420px]">
        <div className="lg:col-span-2 h-full bg-stone-200 rounded-3xl" />
        <div className="hidden lg:grid grid-rows-2 gap-4 h-full">
          <div className="bg-stone-200 rounded-3xl" />
          <div className="bg-stone-200 rounded-3xl" />
        </div>
      </div>

      {/* Detail Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-stone-200 space-y-4">
            <div className="w-40 h-6 bg-stone-200 rounded-md" />
            <div className="grid grid-cols-4 gap-4">
              <div className="h-16 bg-stone-100 rounded-2xl" />
              <div className="h-16 bg-stone-100 rounded-2xl" />
              <div className="h-16 bg-stone-100 rounded-2xl" />
              <div className="h-16 bg-stone-100 rounded-2xl" />
            </div>
            <div className="space-y-2 pt-4">
              <div className="w-full h-4 bg-stone-100 rounded-md" />
              <div className="w-full h-4 bg-stone-100 rounded-md" />
              <div className="w-2/3 h-4 bg-stone-100 rounded-md" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-3xl p-6 border border-stone-200 space-y-4 h-fit">
          <div className="w-28 h-5 bg-stone-200 rounded-md" />
          <div className="w-36 h-8 bg-stone-300 rounded-lg" />
          <div className="h-12 bg-stone-900/20 rounded-2xl" />
        </div>
      </div>
    </div>
  );
};

// Notification List Skeleton
export const NotificationSkeleton: React.FC = () => {
  return (
    <div className="space-y-3 animate-pulse p-2">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} className="p-3 bg-stone-50 rounded-2xl border border-stone-100 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-stone-200 shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="w-3/4 h-4 bg-stone-200 rounded-md" />
            <div className="w-full h-3 bg-stone-100 rounded-md" />
            <div className="w-20 h-2.5 bg-stone-100 rounded-sm" />
          </div>
        </div>
      ))}
    </div>
  );
};
