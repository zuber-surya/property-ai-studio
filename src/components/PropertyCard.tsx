import React from 'react';
import { Property } from '../types';
import { Bed, Bath, Square, MapPin, Heart, Sparkles, ArrowUpRight, Calculator } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
  onSelectProperty: (property: Property) => void;
  onOpenEMICalculator: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
  onOpenEMICalculator,
}) => {
  return (
    <div className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-stone-300 transition-all duration-300 flex flex-col h-full">
      
      {/* Property Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center z-10">
          {/* AI Match Badge */}
          <div className="flex items-center gap-1 bg-stone-900/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>{property.matchScore}% Match</span>
          </div>

          {property.featured && (
            <div className="bg-amber-500/95 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Featured
            </div>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
            isFavorite
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-white/80 hover:bg-white text-stone-700 hover:text-rose-500 shadow-sm'
          }`}
          title={isFavorite ? 'Remove from saved' : 'Save property'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Property Type Pill */}
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-stone-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-md shadow-xs">
          {property.propertyType}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Price & EMI */}
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-xl font-black text-stone-900 tracking-tight">
                {property.priceDisplay}
              </span>
              <span className="text-xs text-stone-500 font-normal ml-1">
                (~${property.estimatedMonthly.toLocaleString()}/mo)
              </span>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenEMICalculator(property);
              }}
              className="p-1.5 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
              title="Calculate EMI / Loan"
            >
              <Calculator className="w-4 h-4" />
            </button>
          </div>

          {/* Title & Location */}
          <h3
            onClick={() => onSelectProperty(property)}
            className="mt-2 text-base font-bold text-stone-900 group-hover:text-indigo-600 transition-colors line-clamp-1 cursor-pointer"
          >
            {property.title}
          </h3>

          <div className="flex items-center gap-1 mt-1 text-xs text-stone-500">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-stone-400" />
            <span className="truncate">{property.locationTag}</span>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-3 gap-2 mt-4 py-2.5 px-3 bg-stone-50 rounded-xl text-xs font-semibold text-stone-700 border border-stone-100">
            <div className="flex items-center gap-1.5">
              <Bed className="w-3.5 h-3.5 text-stone-500" />
              <span>{property.bedrooms > 0 ? `${property.bedrooms} Beds` : 'Studio'}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Bath className="w-3.5 h-3.5 text-stone-500" />
              <span>{property.bathrooms} Baths</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Square className="w-3.5 h-3.5 text-stone-500" />
              <span>{property.sqftDisplay}</span>
            </div>
          </div>

          {/* Amenities Chips */}
          <div className="flex flex-wrap gap-1 mt-3">
            {property.amenities.slice(0, 3).map((amenity, i) => (
              <span
                key={i}
                className="text-[10px] font-medium bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md"
              >
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-[10px] font-medium bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded-md">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={property.agent.avatar}
              alt={property.agent.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-xs text-stone-600 font-medium truncate max-w-[110px]">
              {property.agent.name}
            </span>
          </div>

          <button
            onClick={() => onSelectProperty(property)}
            className="flex items-center gap-1 text-xs font-bold text-stone-900 hover:text-indigo-600 transition-colors"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
