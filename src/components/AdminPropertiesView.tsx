import React, { useState } from 'react';
import { Property, PropertyStatus } from '../types';
import { TableSkeleton } from './SkeletonLoader';
import {
  Search,
  Upload,
  Plus,
  Star,
  Tag,
  Edit2,
  Archive,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Check,
  RefreshCw
} from 'lucide-react';

interface AdminPropertiesViewProps {
  properties: Property[];
  onOpenEditor: (property: Property | null) => void;
  onDeleteProperty?: (id: string) => void;
  isLoading?: boolean;
}

export const AdminPropertiesView: React.FC<AdminPropertiesViewProps> = ({
  properties,
  onOpenEditor,
  onDeleteProperty,
  isLoading: initialIsLoading = false,
}) => {
  const [activeStatusTab, setActiveStatusTab] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(initialIsLoading);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 600);
  };


  // Filtered properties
  const filtered = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.address.toLowerCase().includes(searchTerm.toLowerCase());

    if (activeStatusTab === 'All') return matchesSearch;
    if (activeStatusTab === 'Published') return matchesSearch && (p.featured || p.price > 1000000);
    if (activeStatusTab === 'Pending Approval') return matchesSearch && p.price < 1000000 && p.price > 500000;
    if (activeStatusTab === 'Draft') return matchesSearch && p.price <= 500000;
    return matchesSearch;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((p) => p.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Header Controls */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
            Admin Inventory Controller
          </span>
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">Property Management</h2>
          <p className="text-xs text-stone-500">
            Audit listing statuses, adjust pricing, and publish new property assets.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={handleRefresh}
            className="p-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl border border-stone-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Refresh Inventory Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-blue-600' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            onClick={() => alert('Bulk CSV Upload initiated. Select file from device.')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-xl border border-stone-200 transition-colors w-1/2 md:w-auto"
          >
            <Upload className="w-4 h-4 text-stone-600" />
            <span className="hidden lg:inline">Bulk Upload</span>
          </button>

          <button
            onClick={() => onOpenEditor(null)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-md transition-colors w-1/2 md:w-auto shrink-0"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            <span>Add Property</span>
          </button>
        </div>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : (
        <>


      {/* Toolbar & Filter Tabs */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search properties, cities, addresses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          {['All', 'Published', 'Pending Approval', 'Draft', 'Rejected'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveStatusTab(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                activeStatusTab === tab
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <th className="px-4 py-3.5 w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.length > 0 && selectedIds.length === filtered.length}
                    onChange={toggleSelectAll}
                    className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                  />
                </th>
                <th className="px-4 py-3.5">Property</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Specs</th>
                <th className="px-4 py-3.5">Flags</th>
                <th className="px-4 py-3.5">Last Updated</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-100">
              {filtered.map((prop, idx) => {
                const isSelected = selectedIds.includes(prop.id);
                // Assign realistic status for demo UI matching HTML
                const status: PropertyStatus =
                  idx % 4 === 0 ? 'Published' : idx % 4 === 1 ? 'Pending Approval' : idx % 4 === 2 ? 'Draft' : 'Published';

                return (
                  <tr
                    key={prop.id}
                    className={`hover:bg-stone-50/80 transition-colors ${
                      isSelected ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(prop.id)}
                        className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                      />
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="w-12 h-12 rounded-xl object-cover ring-1 ring-stone-200 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-stone-900 hover:text-indigo-600 transition-colors cursor-pointer" onClick={() => onOpenEditor(prop)}>
                            {prop.title}
                          </p>
                          <p className="text-[11px] text-stone-500">{prop.address}, {prop.city}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          status === 'Published'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : status === 'Pending Approval'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : status === 'Draft'
                            ? 'bg-stone-100 text-stone-600 border-stone-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 font-bold text-stone-900">
                      {prop.priceDisplay}
                    </td>

                    <td className="px-4 py-3.5 text-stone-600 font-medium">
                      {prop.bedrooms} Bed • {prop.bathrooms} Bath • {prop.sqftDisplay}
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5 text-stone-400">
                        <Star
                          className={`w-4 h-4 ${
                            prop.featured ? 'text-amber-500 fill-amber-500' : 'opacity-30'
                          }`}
                        />
                        <Tag className="w-4 h-4 opacity-40" />
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-stone-500 text-[11px]">
                      Oct 24, 2026
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onOpenEditor(prop)}
                          className="p-1.5 text-stone-600 hover:text-indigo-600 hover:bg-stone-100 rounded-lg transition-colors"
                          title="Edit Listing"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => alert(`Archived property ${prop.title}`)}
                          className="p-1.5 text-stone-600 hover:text-amber-600 hover:bg-stone-100 rounded-lg transition-colors"
                          title="Archive"
                        >
                          <Archive className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onDeleteProperty && onDeleteProperty(prop.id)}
                          className="p-1.5 text-stone-600 hover:text-rose-600 hover:bg-stone-100 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            Showing <span className="font-bold text-stone-900">{filtered.length}</span> properties
          </div>

          <div className="flex items-center gap-2">
            <button className="p-1.5 text-stone-400 hover:text-stone-800 disabled:opacity-30" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-7 h-7 bg-stone-900 text-white font-bold rounded-lg flex items-center justify-center">
              1
            </button>
            <button className="w-7 h-7 hover:bg-stone-200 text-stone-700 font-bold rounded-lg flex items-center justify-center">
              2
            </button>
            <button className="p-1.5 text-stone-600 hover:text-stone-900">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
        </>
      )}

    </div>
  );
};

