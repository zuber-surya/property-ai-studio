import React from 'react';
import { Search, RotateCcw, Sparkles, Bell, Lightbulb, MapPin } from 'lucide-react';

interface EmptySearchStateProps {
  onResetFilters: () => void;
  onOpenAIChat: () => void;
  onQuickLocationSelect: (loc: string) => void;
}

export const EmptySearchState: React.FC<EmptySearchStateProps> = ({
  onResetFilters,
  onOpenAIChat,
  onQuickLocationSelect,
}) => {
  return (
    <div className="relative py-12 px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-stone-200 shadow-xs text-center overflow-hidden my-6">
      
      {/* Background Graphic Circle */}
      <div className="w-32 h-32 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner border border-stone-200">
          <Search className="w-10 h-10 text-stone-400" />
        </div>
        <div className="absolute top-1 right-1 bg-amber-500 text-white p-2 rounded-full shadow-md animate-bounce">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>

      {/* Main Empty Heading */}
      <h3 className="text-2xl font-extrabold text-stone-900 tracking-tight">
        No properties match your filters
      </h3>

      <p className="mt-2 text-sm text-stone-500 max-w-md mx-auto">
        We couldn't find exact matches for your current combination of price, location, and amenities. Try broadening your criteria.
      </p>

      {/* Main Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onResetFilters}
          className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-xs"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Broaden your search</span>
        </button>

        <button
          onClick={onOpenAIChat}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-xs hover:opacity-95"
        >
          <Sparkles className="w-4 h-4" />
          <span>Try guided matching instead</span>
        </button>
      </div>

      {/* Popular Area Suggestion Chips */}
      <div className="mt-8 pt-6 border-t border-stone-100 max-w-lg mx-auto">
        <span className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-3">
          Popular Locations & Categories
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['Miami', 'Palo Alto', 'Austin', 'Bangalore', 'Under $2M', 'Recently Added'].map((chip) => (
            <button
              key={chip}
              onClick={() => {
                if (chip === 'Under $2M') {
                  onResetFilters();
                } else {
                  onQuickLocationSelect(chip);
                }
              }}
              className="flex items-center gap-1 text-xs font-medium bg-stone-100 hover:bg-stone-200 text-stone-700 px-3 py-1.5 rounded-lg transition-colors"
            >
              <MapPin className="w-3 h-3 text-stone-400" />
              <span>{chip}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Bottom-Right AI Insight Banner */}
      <div className="mt-8 bg-gradient-to-r from-indigo-900 to-stone-900 text-white p-4 rounded-2xl text-left max-w-xl mx-auto shadow-lg flex items-start gap-3 border border-indigo-500/30">
        <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-300 shrink-0">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div className="flex-grow">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Assistant Recommendation</h4>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full">Pro Tip</span>
          </div>
          <p className="text-xs text-stone-300 mt-1">
            Based on your search profile, properties matching your preferences in Palo Alto and Austin usually get listed mid-week.
          </p>
          <button
            onClick={onOpenAIChat}
            className="mt-2 text-xs text-indigo-300 hover:text-white font-bold flex items-center gap-1 underline"
          >
            <Bell className="w-3 h-3" />
            <span>Set up automated AI alert for new matches</span>
          </button>
        </div>
      </div>

    </div>
  );
};
