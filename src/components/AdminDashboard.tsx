import React, { useState } from 'react';
import { DashboardStatsSkeleton, TableSkeleton } from './SkeletonLoader';
import {
  Building2,
  Users,
  TrendingUp,
  TrendingDown,
  Sparkles,
  AlertTriangle,
  ArrowUpRight,
  Eye,
  Plus,
  Bot,
  MessageSquare,
  BarChart2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  RefreshCw
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigateToProperties: () => void;
  onNavigateToLeads: () => void;
  onNavigateToAIConfig: () => void;
  onSelectLeadDetail: (leadId: string) => void;
  isLoading?: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onNavigateToProperties,
  onNavigateToLeads,
  onNavigateToAIConfig,
  onSelectLeadDetail,
  isLoading: initialIsLoading = false,
}) => {
  const [loading, setLoading] = useState(initialIsLoading);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
            PropVista Command Center
          </span>
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">Performance Overview</h2>
          <p className="text-xs text-stone-500">Real-time insights for your real estate ecosystem.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="p-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold border border-stone-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Refresh Command Center Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-blue-600' : ''}`} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>

          <button
            onClick={onNavigateToAIConfig}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-indigo-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md hover:opacity-95 transition-all"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>AI Insights & Config</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-6">
          <DashboardStatsSkeleton />
          <TableSkeleton rows={4} />
        </div>
      ) : (
        <>


      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Building2 className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +12%
            </span>
          </div>
          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Total Listings</p>
          <h3 className="text-2xl font-black text-stone-900 mt-1">1,284</h3>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 bg-purple-50 text-purple-600 rounded-xl">
              <Users className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +8.4%
            </span>
          </div>
          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Active Leads</p>
          <h3 className="text-2xl font-black text-stone-900 mt-1">342</h3>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <BarChart2 className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-rose-600 flex items-center gap-0.5">
              <TrendingDown className="w-3.5 h-3.5" /> -2.1%
            </span>
          </div>
          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Conversion Rate</p>
          <h3 className="text-2xl font-black text-stone-900 mt-1">4.8%</h3>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <Eye className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +24%
            </span>
          </div>
          <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Sessions</p>
          <h3 className="text-2xl font-black text-stone-900 mt-1">12.5k</h3>
        </div>

      </div>

      {/* High Priority Banner: Unclaimed Leads */}
      <section
        onClick={onNavigateToLeads}
        className="relative overflow-hidden bg-gradient-to-r from-rose-900 via-rose-950 to-stone-900 text-white border border-rose-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 cursor-pointer hover:border-rose-600 transition-all group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-rose-600 text-white w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
            <AlertTriangle className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-black tracking-tight">24 Unclaimed Leads</h4>
              <span className="bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                High Priority
              </span>
            </div>
            <p className="text-xs text-rose-200 mt-1 max-w-xl leading-relaxed font-normal">
              Urgent response needed. Potential high-budget clients waiting over 4 hours. Distribute to agents to maintain conversion health.
            </p>
          </div>
        </div>

        <button
          onClick={onNavigateToLeads}
          className="bg-rose-500 hover:bg-rose-400 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-md transition-all shrink-0"
        >
          Distribute Leads Now
        </button>
      </section>

      {/* Main Data Visual Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols): Charts & Listings */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Bar Chart: Lead Source Breakdown */}
            <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-4">
                Lead Source Breakdown
              </h4>

              <div className="flex items-end justify-between gap-3 h-40 pt-4">
                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="w-full bg-indigo-100 hover:bg-indigo-200 transition-all rounded-t-lg h-[65%]" />
                  <span className="text-[10px] font-bold text-stone-500">Social</span>
                </div>

                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all rounded-t-lg h-[85%]" />
                  <span className="text-[10px] font-bold text-stone-500">Search</span>
                </div>

                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="w-full bg-purple-500 hover:bg-purple-600 transition-all rounded-t-lg h-[45%]" />
                  <span className="text-[10px] font-bold text-stone-500">AI Chat</span>
                </div>

                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="w-full bg-indigo-200 hover:bg-indigo-300 transition-all rounded-t-lg h-[30%]" />
                  <span className="text-[10px] font-bold text-stone-500">Referral</span>
                </div>

                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="w-full bg-stone-200 hover:bg-stone-300 transition-all rounded-t-lg h-[25%]" />
                  <span className="text-[10px] font-bold text-stone-500">Email</span>
                </div>
              </div>
            </div>

            {/* Line Chart: Property Views Over Time */}
            <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex flex-col justify-between">
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-4">
                Property Views Over Time
              </h4>

              <div className="h-40 flex items-center justify-center relative">
                <svg className="w-full h-full text-indigo-600" fill="none" viewBox="0 0 400 150">
                  <path
                    d="M0 130C40 120 80 145 120 100C160 55 200 80 240 40C280 0 320 60 360 45C400 30 440 30 480 30"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 130C40 120 80 145 120 100C160 55 200 80 240 40C280 0 320 60 360 45C400 30 440 30 480 30V150H0V130Z"
                    fill="currentColor"
                    fillOpacity="0.1"
                  />
                </svg>

                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-stone-400 font-bold px-1">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>

          </div>

          {/* Asymmetric Bento Listing Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onClick={onNavigateToProperties}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs cursor-pointer group hover:border-stone-400 transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
                  alt="Azure Sky Residence"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black text-stone-900 shadow-sm">
                  $4.2M
                </div>
              </div>
              <div className="p-5 space-y-2">
                <h5 className="text-sm font-bold text-stone-900">The Azure Sky Residence</h5>
                <p className="text-xs text-stone-500">Bel-Air, CA • 6 BD • 7 BA</p>
                <div className="flex gap-2 pt-1">
                  <span className="bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    New Listing
                  </span>
                  <span className="bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 border border-purple-200">
                    <Sparkles className="w-3 h-3 text-purple-600" /> AI Boosted
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-stone-100 rounded-3xl border border-indigo-100 p-6 flex flex-col justify-center items-center text-center space-y-3">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center">
                <Plus className="w-7 h-7" />
              </div>
              <h5 className="text-sm font-bold text-stone-900">Expand Inventory</h5>
              <p className="text-xs text-stone-600 max-w-xs">
                Ingest listings directly or create a new property listing with AI optimization.
              </p>
              <button
                onClick={onNavigateToProperties}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
              >
                Create / Manage Listings
              </button>
            </div>
          </div>

        </div>

        {/* Right Column (4 cols): Activity & Leaderboard */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Recent Activity Feed */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              Recent Activity
            </h4>

            <div className="space-y-4 text-xs">
              {/* Activity 1 */}
              <div
                onClick={() => onSelectLeadDetail('lead-sarah')}
                className="p-3 bg-stone-50 rounded-2xl border border-stone-100 hover:bg-indigo-50/50 transition-all cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-stone-900">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full" />
                    New Lead: Sarah Jenkins
                  </span>
                  <span className="text-[10px] text-stone-400 font-normal">2m ago</span>
                </div>
                <p className="text-stone-600 text-[11px]">
                  Interested in "Azure Sky Residence". Budget: $4.5M.
                </p>
                <div className="pt-1 flex gap-2 font-bold text-[10px] text-indigo-600">
                  <span>View Lead Profile →</span>
                </div>
              </div>

              {/* Activity 2 */}
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100 space-y-1">
                <div className="flex items-center justify-between font-bold text-stone-900">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    Price Reduced
                  </span>
                  <span className="text-[10px] text-stone-400 font-normal">45m ago</span>
                </div>
                <p className="text-stone-600 text-[11px]">
                  "Sunset Boulevard Loft" reduced by $150,000. Update sent to 12 leads.
                </p>
              </div>

              {/* Activity 3 */}
              <div
                onClick={onNavigateToAIConfig}
                className="p-3 bg-purple-50 rounded-2xl border border-purple-200 text-stone-900 space-y-2 cursor-pointer hover:bg-purple-100/60 transition-all"
              >
                <div className="flex items-center justify-between font-bold text-purple-900">
                  <span className="flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-purple-600" />
                    AI Chatbot Escalation
                  </span>
                  <span className="text-[10px] text-purple-600 font-normal">1h ago</span>
                </div>
                <p className="text-[11px] text-purple-950 italic">
                  "How soon can I schedule a private viewing for tomorrow?"
                </p>
                <button className="w-full py-1.5 bg-purple-700 text-white font-bold text-[10px] rounded-xl shadow-2xs">
                  Review AI Config & Chat Logs
                </button>
              </div>
            </div>
          </div>

          {/* Agent Leaderboard */}
          <div className="bg-stone-900 text-white rounded-3xl p-5 shadow-xl border border-stone-800 space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Agent Leaderboard
              </h4>
              <p className="text-[11px] text-stone-400">Top performers this month</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-stone-800/80 rounded-2xl border border-stone-700">
                <div className="flex items-center gap-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
                    alt="Emma Wilson"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-amber-400"
                  />
                  <div>
                    <span className="font-bold text-white block">Emma Wilson</span>
                    <span className="text-[10px] text-stone-400">14 Deals Closed</span>
                  </div>
                </div>
                <span className="font-black text-amber-400">$12.4M</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-stone-800/80 rounded-2xl border border-stone-700">
                <div className="flex items-center gap-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                    alt="Marcus Thorne"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-stone-600"
                  />
                  <div>
                    <span className="font-bold text-white block">Marcus Thorne</span>
                    <span className="text-[10px] text-stone-400">11 Deals Closed</span>
                  </div>
                </div>
                <span className="font-black text-white">$9.8M</span>
              </div>
            </div>
          </div>

        </div>

      </div>
        </>
      )}

    </div>
  );
};

