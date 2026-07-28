import React, { useState } from 'react';
import { Property } from '../types';
import {
  Heart,
  UserCheck,
  History,
  Bell,
  Plus,
  HelpCircle,
  Settings,
  Building2,
  Home,
  Sparkles,
  ChevronRight,
  Clock,
  CheckCircle2,
  Calendar,
  Search
} from 'lucide-react';

interface CustomerDashboardViewProps {
  savedProperties: Property[];
  onSelectProperty: (property: Property) => void;
  onNavigateToCatalog: () => void;
  onOpenNewInquiry: () => void;
}

export const CustomerDashboardView: React.FC<CustomerDashboardViewProps> = ({
  savedProperties,
  onSelectProperty,
  onNavigateToCatalog,
  onOpenNewInquiry,
}) => {
  const [activeCustomerTab, setActiveCustomerTab] = useState<
    'dashboard' | 'saved' | 'requirements' | 'history' | 'notifications'
  >('dashboard');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Banner / Welcome Bar */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
              PropVista Customer Portal
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-semibold">
              Verified Buyer Account
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Welcome back, Sarah</h2>
          <p className="text-xs text-stone-400 mt-1">
            Track your saved wishlist properties, tour bookings, and AI recommendation insights.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onNavigateToCatalog}
            className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-stone-700 transition-all"
          >
            <Search className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Property Search</span>
          </button>

          <button
            onClick={onOpenNewInquiry}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:opacity-95 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Property Inquiry</span>
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Saved Properties Card (Large - 8 Cols) */}
        <section className="md:col-span-8 bg-white rounded-3xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-base font-bold text-stone-900">Saved Properties Wishlist</h3>
              <p className="text-xs text-stone-500">You have {savedProperties.length} active properties tracked in your wishlist.</p>
            </div>
            <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold px-3 py-1 rounded-full text-xs">
              {savedProperties.length} Saved
            </span>
          </div>

          {/* Property Cards Preview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {savedProperties.slice(0, 3).map((prop) => (
              <div
                key={prop.id}
                onClick={() => onSelectProperty(prop)}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer border border-stone-200 shadow-xs"
              >
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent p-3 flex flex-col justify-end">
                  <p className="text-white font-bold text-xs line-clamp-1">{prop.title}</p>
                  <p className="text-[10px] text-amber-300 font-medium">{prop.priceDisplay}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
            <span className="text-xs text-stone-500 font-medium">Updated 2 hours ago with AI match ratings</span>
            <button
              onClick={onNavigateToCatalog}
              className="text-xs font-bold text-stone-900 hover:text-indigo-600 flex items-center gap-1"
            >
              <span>Explore All Listings</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Requirement Profile Card (4 Cols) */}
        <section className="md:col-span-4 bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <UserCheck className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Requirement Profile</h3>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-[10px] text-stone-400 block font-medium">Target Budget</span>
              <p className="text-xl font-black text-white">$1.2M - $2.5M</p>
            </div>

            <div className="h-px bg-stone-800 w-full" />

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-[10px] text-stone-400 block font-medium">Preferred Location</span>
                <p className="font-bold text-stone-200">San Francisco, CA</p>
              </div>
              <div>
                <span className="text-[10px] text-stone-400 block font-medium">Property Type</span>
                <p className="font-bold text-stone-200">Residential</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-800">
            <button
              onClick={onOpenNewInquiry}
              className="text-indigo-400 font-bold text-xs flex items-center gap-1 hover:underline"
            >
              <span>Edit Requirement Profile</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Recent Inquiries Card (7 Cols) */}
        <section className="md:col-span-7 bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-stone-900">Recent Inquiries & Scheduled Tours</h3>
            <span className="text-xs font-bold text-stone-500">3 Active Records</span>
          </div>

          <div className="divide-y divide-stone-100 text-xs">
            <div className="py-3 flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 group-hover:text-indigo-600 transition-colors">
                    Modern Waterfront Penthouse & Sky Garden
                  </p>
                  <p className="text-[11px] text-stone-500">Tour completed on Oct 12 with Sarah Jenkins</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                Toured
              </span>
            </div>

            <div className="py-3 flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 group-hover:text-indigo-600 transition-colors">
                    Silicon Valley Smart Luxury Villa
                  </p>
                  <p className="text-[11px] text-stone-500">Follow-up requested on Oct 14</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">
                Inquiry Sent
              </span>
            </div>

            <div className="py-3 flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-800">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 group-hover:text-indigo-600 transition-colors">
                    Cyber-Hub Eco Townhome (3BHK)
                  </p>
                  <p className="text-[11px] text-stone-500">Pending agent callback</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200">
                Contacted
              </span>
            </div>
          </div>
        </section>

        {/* Notifications Feed Card (5 Cols) */}
        <section className="md:col-span-5 bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-stone-900">Notifications & AI Insights</h3>
            <span className="w-2 h-2 bg-rose-500 rounded-full" />
          </div>

          <div className="space-y-3">
            {/* AI Insight Notification Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900 to-stone-900 text-white space-y-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>AI Recommendation Alert</span>
              </div>
              <p className="text-xs font-bold text-white">12 new properties match your saved search</p>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                Gemini AI identified 3 listings in Palo Alto and Miami that closely match your 3BHK preferences.
              </p>
              <button
                onClick={onNavigateToCatalog}
                className="mt-2 py-1.5 px-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-[11px] rounded-xl shadow-xs"
              >
                Review Matches
              </button>
            </div>

            {/* Tour Reminder */}
            <div className="flex gap-3 p-3 bg-stone-50 rounded-2xl border border-stone-100 text-xs">
              <Clock className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-stone-900">Tour Reminder</p>
                <p className="text-stone-500 text-[11px]">Visit to 1280 University Ave is scheduled for tomorrow at 2:00 PM.</p>
              </div>
            </div>

            {/* Documents Verified */}
            <div className="flex gap-3 p-3 bg-stone-50 rounded-2xl border border-stone-100 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-stone-900">Financial Documents Verified</p>
                <p className="text-stone-500 text-[11px]">Underwriting team verified pre-approval status.</p>
              </div>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
};
