import React from 'react';
import { BarChart3, TrendingUp, Sparkles, DollarSign, Building2, Users } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Real Estate Market Intelligence & Pipeline Metrics
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight">CRM Analytics Dashboard</h2>
        </div>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider">Active Pipeline</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-stone-900">$12,850,000</div>
          <p className="text-[11px] text-emerald-600 font-semibold">↑ +18.4% from last month</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider">AI Match Score Avg</span>
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-indigo-600">94.2%</div>
          <p className="text-[11px] text-stone-500 font-medium">Based on 128 Gemini buyer queries</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider">Active Inventory</span>
            <Building2 className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-stone-900">7 Properties</div>
          <p className="text-[11px] text-stone-500 font-medium">Miami, Palo Alto, Austin, Bangalore</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-bold uppercase tracking-wider">Qualified Leads</span>
            <Users className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-stone-900">14 Active</div>
          <p className="text-[11px] text-emerald-600 font-semibold">↑ +4 new this week</p>
        </div>

      </div>

      {/* Market Visual breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Market Demand by City */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
            Regional Buyer Search Demand
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold text-stone-800 mb-1">
                <span>Palo Alto / Silicon Valley</span>
                <span>38%</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full rounded-full w-[38%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-stone-800 mb-1">
                <span>Miami Waterfront</span>
                <span>28%</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-[28%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-stone-800 mb-1">
                <span>Austin Tech Corridor</span>
                <span>20%</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full w-[20%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-stone-800 mb-1">
                <span>Bangalore Outer Ring / Whitefield</span>
                <span>14%</span>
              </div>
              <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full w-[14%]" />
              </div>
            </div>
          </div>
        </div>

        {/* AI Match Accuracy Insight */}
        <div className="bg-gradient-to-br from-stone-900 to-indigo-950 text-white p-6 rounded-3xl border border-indigo-500/30 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>AI Matching Engine Report</span>
          </div>

          <p className="text-sm text-stone-200 leading-relaxed font-normal">
            "Natural language search processing has reduced lead bounce rate by 42%. Properties with detailed amenity metadata (e.g., Solar, Sky Garden, Fiber) achieved 2.5x higher inquiry rates."
          </p>

          <div className="pt-4 border-t border-white/10 text-xs text-stone-400 font-medium">
            Model: <span className="text-white font-bold">gemini-3.6-flash</span> • Latency: <span className="text-emerald-400 font-bold">180ms</span>
          </div>
        </div>

      </div>

    </div>
  );
};
