import React from 'react';
import { AnalyticsView } from './AnalyticsView';
import { Download, FileBarChart, Filter } from 'lucide-react';

export const AdminReportsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Executive Intelligence & Financial Analytics
          </span>
          <h2 className="text-2xl font-black tracking-tight">Business Reports & Market Trends</h2>
          <p className="text-xs text-stone-400 mt-1">
            Analyze property sales volume, AI match conversions, regional buyer demand, and pipeline velocities.
          </p>
        </div>

        <button
          onClick={() => alert('Downloading executive summary report PDF...')}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export PDF Summary</span>
        </button>
      </div>

      {/* Embedded Analytics Component */}
      <AnalyticsView />

    </div>
  );
};
