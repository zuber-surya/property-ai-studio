import React, { useState } from 'react';
import { Property, FilterState } from '../types';
import { PropertyCard } from './PropertyCard';
import { EmptySearchState } from './EmptySearchState';
import { PropertyGridSkeleton } from './SkeletonLoader';
import { LayoutGrid, List, Map, Sparkles, FilterX } from 'lucide-react';

interface PropertyGridProps {
  properties: Property[];
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onOpenEMICalculator: (property: Property) => void;
  onOpenAIChat: () => void;
  aiSearchQuery?: string;
  aiExtractedIntent?: string;
  isLoading?: boolean;
}

export const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties,
  filters,
  onFilterChange,
  onResetFilters,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
  onOpenEMICalculator,
  onOpenAIChat,
  aiSearchQuery,
  aiExtractedIntent,
  isLoading = false,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');

  return (
    <div className="space-y-4">

      
      {/* Active AI Search Banner (if AI Query active) */}
      {aiSearchQuery && (
        <div className="bg-gradient-to-r from-stone-900 via-indigo-950 to-stone-900 text-white p-4 rounded-2xl border border-indigo-500/30 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-xl">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  AI Property Match Mode
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.5 rounded-full">
                  Gemini Active
                </span>
              </div>
              <p className="text-xs text-stone-200 font-medium mt-0.5">
                Query: "{aiSearchQuery}" {aiExtractedIntent && `— (${aiExtractedIntent})`}
              </p>
            </div>
          </div>

          <button
            onClick={onResetFilters}
            className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors shrink-0"
          >
            <FilterX className="w-3.5 h-3.5" />
            <span>Clear AI Query</span>
          </button>
        </div>
      )}

      {/* Grid Control Toolbar */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Results Count & Applied Filter Tags */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-bold text-stone-900">
            {properties.length} {properties.length === 1 ? 'Property' : 'Properties'} Available
          </span>

          {filters.location && (
            <span className="text-xs bg-stone-100 text-stone-700 font-medium px-2.5 py-1 rounded-lg">
              Location: {filters.location}
            </span>
          )}

          {filters.bedrooms && (
            <span className="text-xs bg-stone-100 text-stone-700 font-medium px-2.5 py-1 rounded-lg">
              {filters.bedrooms}+ Beds
            </span>
          )}
        </div>

        {/* View Mode & Sort Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-stone-500 font-medium hidden sm:inline">Sort by:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="bg-stone-50 border border-stone-200 text-stone-800 font-semibold rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              <option value="ai-match">Highest AI Match Score</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Listed</option>
            </select>
          </div>

          {/* View Toggle Buttons */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>

            <button
              onClick={() => setViewMode('map')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'map'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
              title="Map View"
            >
              <Map className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Grid Content / Loading Skeleton / Zero Results State */}
      {isLoading ? (
        <PropertyGridSkeleton count={6} />
      ) : properties.length === 0 ? (
        <EmptySearchState
          onResetFilters={onResetFilters}
          onOpenAIChat={onOpenAIChat}
          onQuickLocationSelect={(loc) => onFilterChange({ location: loc })}
        />
      ) : viewMode === 'map' ? (

        <div className="bg-stone-100 rounded-3xl border border-stone-200 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
          <Map className="w-12 h-12 text-stone-400 mb-3" />
          <h4 className="text-lg font-bold text-stone-900">Interactive Location Map View</h4>
          <p className="text-xs text-stone-500 max-w-sm mt-1">
            Showing geographical distribution of {properties.length} properties across Miami, Palo Alto, Austin, and Bangalore.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full mt-6">
            {properties.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProperty(p)}
                className="bg-white p-3 rounded-xl border border-stone-200 shadow-xs text-left cursor-pointer hover:border-indigo-500 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">{p.title}</span>
                  <span className="text-xs font-extrabold text-emerald-600">{p.priceDisplay}</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">📍 {p.locationTag}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={isFavorite(property.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectProperty={onSelectProperty}
              onOpenEMICalculator={onOpenEMICalculator}
            />
          ))}
        </div>
      )}

    </div>
  );
};
