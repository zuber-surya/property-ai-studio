import React from 'react';
import { FilterState, PropertyType } from '../types';
import { PROPERTY_AMENITIES_LIST } from '../data/properties';
import { RotateCcw, SlidersHorizontal, DollarSign, MapPin, BedDouble } from 'lucide-react';

interface PropertyFiltersProps {
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalMatches: number;
}

export const PropertyFilters: React.FC<PropertyFiltersProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalMatches,
}) => {
  const propertyTypeOptions: PropertyType[] = ['Residential', 'Commercial', 'Industrial', 'Land'];

  const togglePropertyType = (type: PropertyType) => {
    const current = filters.propertyTypes;
    const exists = current.includes(type);
    const updated = exists ? current.filter((t) => t !== type) : [...current, type];
    onFilterChange({ propertyTypes: updated });
  };

  const toggleAmenity = (amenity: string) => {
    const current = filters.amenities;
    const exists = current.includes(amenity);
    const updated = exists ? current.filter((a) => a !== amenity) : [...current, amenity];
    onFilterChange({ amenities: updated });
  };

  return (
    <aside className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-6">
      
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-stone-700" />
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
            Filters
          </h3>
          <span className="text-xs bg-stone-100 font-semibold text-stone-600 px-2 py-0.5 rounded-full">
            {totalMatches} Properties
          </span>
        </div>

        <button
          onClick={onResetFilters}
          className="flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900 hover:underline font-medium"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Location Filter */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-stone-800 mb-2">
          <MapPin className="w-3.5 h-3.5 text-stone-500" />
          <span>Location</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Miami, Palo Alto, Austin..."
          value={filters.location}
          onChange={(e) => onFilterChange({ location: e.target.value })}
          className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 focus:bg-white transition-all"
        />
      </div>

      {/* Property Types */}
      <div>
        <label className="block text-xs font-bold text-stone-800 mb-2">
          Property Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          {propertyTypeOptions.map((type) => {
            const isSelected = filters.propertyTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => togglePropertyType(type)}
                className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all text-left ${
                  isSelected
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-100'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Inputs */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-stone-800 mb-2">
          <DollarSign className="w-3.5 h-3.5 text-stone-500" />
          <span>Price Range ($)</span>
        </label>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-[10px] text-stone-400 font-medium">Min Price</span>
            <input
              type="number"
              placeholder="Any"
              value={filters.priceMin || ''}
              onChange={(e) =>
                onFilterChange({ priceMin: e.target.value ? Number(e.target.value) : null })
              }
              className="w-full px-2.5 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
            />
          </div>

          <div>
            <span className="text-[10px] text-stone-400 font-medium">Max Price</span>
            <input
              type="number"
              placeholder="Any"
              value={filters.priceMax || ''}
              onChange={(e) =>
                onFilterChange({ priceMax: e.target.value ? Number(e.target.value) : null })
              }
              className="w-full px-2.5 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
            />
          </div>
        </div>

        {/* Quick Price Presets */}
        <div className="flex flex-wrap gap-1 mt-2">
          <button
            onClick={() => onFilterChange({ priceMin: null, priceMax: 1000000 })}
            className="text-[10px] bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded-md font-medium"
          >
            Under $1M
          </button>
          <button
            onClick={() => onFilterChange({ priceMin: 1000000, priceMax: 2500000 })}
            className="text-[10px] bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded-md font-medium"
          >
            $1M - $2.5M
          </button>
          <button
            onClick={() => onFilterChange({ priceMin: 2500000, priceMax: null })}
            className="text-[10px] bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded-md font-medium"
          >
            $2.5M+
          </button>
        </div>
      </div>

      {/* Bedroom Count Buttons */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-stone-800 mb-2">
          <BedDouble className="w-3.5 h-3.5 text-stone-500" />
          <span>Bedrooms</span>
        </label>

        <div className="flex gap-1.5">
          {[null, 1, 2, 3, 4].map((beds) => {
            const isSelected = filters.bedrooms === beds;
            return (
              <button
                key={beds ?? 'any'}
                type="button"
                onClick={() => onFilterChange({ bedrooms: beds })}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                {beds === null ? 'Any' : `${beds}+`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Amenities Checkboxes */}
      <div>
        <label className="block text-xs font-bold text-stone-800 mb-2">
          Amenities & Features
        </label>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {PROPERTY_AMENITIES_LIST.map((amenity) => {
            const isChecked = filters.amenities.includes(amenity);
            return (
              <label
                key={amenity}
                className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer hover:text-stone-900"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleAmenity(amenity)}
                  className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                />
                <span>{amenity}</span>
              </label>
            );
          })}
        </div>
      </div>

    </aside>
  );
};
