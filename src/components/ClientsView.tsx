import React, { useState } from 'react';
import { Lead } from '../types';
import { TableSkeleton } from './SkeletonLoader';
import { Users, UserPlus, Sparkles, Phone, Mail, Search, ChevronRight, Filter, RefreshCw } from 'lucide-react';

interface ClientsViewProps {
  leads: Lead[];
  onOpenAddLead: () => void;
  onUpdateLeadStatus: (id: string, newStatus: Lead['status']) => void;
  isLoading?: boolean;
}

export const ClientsView: React.FC<ClientsViewProps> = ({
  leads,
  onOpenAddLead,
  onUpdateLeadStatus,
  isLoading: initialIsLoading = false,
}) => {
  const [search, setSearch] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [loading, setLoading] = useState(initialIsLoading);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 600);
  };


  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.preferredLocation.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      selectedStatusFilter === 'All' || lead.status === selectedStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const statuses: Lead['status'][] = ['New', 'Qualified', 'Showing', 'Offer', 'Closed'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
              PropVista CRM Engine
            </span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-semibold">
              Live Pipeline
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Client Lead Intelligence</h2>
          <p className="text-xs text-stone-400 mt-1">
            Track client budget profiles, property matches, and deal stages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="p-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl text-xs font-bold border border-stone-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Refresh Leads Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
            <span className="hidden sm:inline">Refresh Leads</span>
          </button>

          <button
            onClick={onOpenAddLead}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:opacity-95 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add New Lead</span>
          </button>
        </div>
      </div>

      {loading ? (
        <TableSkeleton rows={6} />
      ) : (
        <>


      {/* Pipeline Toolbar */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search leads by name, email, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          {['All', 'New', 'Qualified', 'Showing', 'Offer', 'Closed'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                selectedStatusFilter === st
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

      </div>

      {/* Leads Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLeads.map((lead) => (
          <div
            key={lead.id}
            className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              {/* Header Avatar & Status Dropdown */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={lead.avatar}
                    alt={lead.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-stone-200"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{lead.name}</h4>
                    <p className="text-[11px] text-stone-500 font-medium">
                      {lead.role ? `${lead.role} • ${lead.company}` : lead.company || 'Private Buyer'}
                    </p>
                  </div>
                </div>

                {/* Status Dropdown */}
                <select
                  value={lead.status}
                  onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as any)}
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border focus:outline-none ${
                    lead.status === 'Closed'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : lead.status === 'Offer'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : lead.status === 'Showing'
                      ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      : 'bg-stone-100 text-stone-700 border-stone-200'
                  }`}
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Match Score & Budget */}
              <div className="grid grid-cols-2 gap-2 mt-4 p-3 bg-stone-50 rounded-xl border border-stone-100 text-xs">
                <div>
                  <span className="text-[10px] text-stone-400 font-medium block">Budget</span>
                  <span className="font-extrabold text-stone-900">{lead.budgetDisplay}</span>
                </div>

                <div>
                  <span className="text-[10px] text-stone-400 font-medium block">AI Match Score</span>
                  <span className="font-extrabold text-indigo-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-500" />
                    {lead.matchScore}% Score
                  </span>
                </div>
              </div>

              {/* Preferences */}
              <div className="mt-3 text-xs space-y-1">
                <p className="text-stone-600">
                  <span className="font-semibold text-stone-800">Target Location:</span>{' '}
                  {lead.preferredLocation}
                </p>
                {lead.notes && (
                  <p className="text-stone-500 text-[11px] line-clamp-2 italic bg-amber-50/60 p-2 rounded-lg border border-amber-100">
                    "{lead.notes}"
                  </p>
                )}
              </div>
            </div>

            {/* Footer Contact Actions */}
            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
              <span className="text-[10px] text-stone-400 font-medium">Added {lead.createdAt}</span>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${lead.phone}`}
                  className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
                  title="Call Client"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`mailto:${lead.email}`}
                  className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
                  title="Email Client"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
        </>
      )}

    </div>
  );
};

