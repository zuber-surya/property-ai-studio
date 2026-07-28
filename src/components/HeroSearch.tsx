import React, { useState } from 'react';
import { Search, Sparkles, Mic, ArrowRight, CheckCircle2, Shield, HeartHandshake } from 'lucide-react';

interface HeroSearchProps {
  onSearch: (naturalQuery: string) => void;
  isLoading: boolean;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({ onSearch, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const quickPills = [
    '3BHK under 80 lakhs near tech park',
    'Palo Alto under $2.5M with smart solar',
    'Miami waterfront penthouse with sky garden',
    'Austin eco townhome near downtown'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSearch(prompt.trim());
    }
  };

  return (
    <div className="relative bg-gradient-to-b from-stone-900 via-stone-900 to-stone-800 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Subtle Mesh */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-emerald-300 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>Gemini-3.6-Flash AI Natural Language Property Engine</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Find your dream space in plain English
        </h1>
        
        <p className="mt-3 text-stone-300 text-sm sm:text-base max-w-2xl mx-auto font-normal">
          Describe your ideal lifestyle, budget, location, or amenities. Our AI analyzes market inventory in real-time to match your exact parameters.
        </p>

        {/* Natural Language Search Input Box */}
        <form onSubmit={handleSubmit} className="mt-8 max-w-2xl mx-auto">
          <div className="relative flex items-center bg-white rounded-2xl shadow-2xl p-2 border border-stone-200">
            <div className="pl-3 text-stone-400">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>

            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Try '3BHK under 80 lakhs near tech park' or 'Palo Alto villa with pool'..."
              className="w-full pl-3 pr-2 py-3 text-stone-900 placeholder-stone-400 text-sm sm:text-base focus:outline-none font-medium"
            />

            <button
              type="button"
              onClick={() => {
                const speechPrompts = [
                  '3BHK under 80 lakhs near tech park',
                  'Waterfront penthouse with private elevator in Miami',
                  'Palo Alto smart villa under 2.5 million'
                ];
                const randomPrompt = speechPrompts[Math.floor(Math.random() * speechPrompts.length)];
                setPrompt(randomPrompt);
              }}
              className="p-2 text-stone-400 hover:text-stone-700 transition-colors hidden sm:block mr-1"
              title="Voice Search Simulation"
            >
              <Mic className="w-5 h-5" />
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md shrink-0 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Matching...</span>
                </>
              ) : (
                <>
                  <span>Get Matched</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Quick Suggestion Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-stone-400 font-medium">Popular AI Queries:</span>
          {quickPills.map((pill, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPrompt(pill);
                onSearch(pill);
              }}
              className="px-3 py-1 rounded-full bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700 transition-all hover:scale-102"
            >
              ✨ {pill}
            </button>
          ))}
        </div>

        {/* 3 Step Trust Signals */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left border-t border-stone-800 pt-8">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Instant AI Match</h4>
              <p className="text-xs text-stone-400 mt-0.5">Scored against 100+ property parameters and neighborhood metrics.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Verified Title Docs</h4>
              <p className="text-xs text-stone-400 mt-0.5">Directly verified through certified regional title agents.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Zero Spam Broker Policy</h4>
              <p className="text-xs text-stone-400 mt-0.5">Direct agent chat & tour schedules with zero pushy sales calls.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
