import React, { useState } from 'react';
import { Property } from '../types';
import {
  LayoutGrid,
  Heart,
  Sliders,
  History,
  Bell,
  Search,
  Plus,
  UserCheck,
  Building2,
  Home,
  Sparkles,
  ChevronRight,
  Clock,
  CheckCircle2,
  Calendar,
  DollarSign,
  MapPin,
  Check,
  X,
  Phone,
  Mail,
  MessageSquare,
  Trash2,
  CalendarCheck,
  ShieldAlert,
  Save,
  CheckSquare
} from 'lucide-react';

interface CustomerDashboardViewProps {
  savedProperties: Property[];
  onSelectProperty: (property: Property) => void;
  onNavigateToCatalog: () => void;
  onOpenNewInquiry: () => void;
  initialTab?: 'dashboard' | 'saved' | 'requirements' | 'history' | 'notifications';
  onRemoveFavorite?: (id: string) => void;
}

export const CustomerDashboardView: React.FC<CustomerDashboardViewProps> = ({
  savedProperties,
  onSelectProperty,
  onNavigateToCatalog,
  onOpenNewInquiry,
  initialTab = 'dashboard',
  onRemoveFavorite,
}) => {
  const [activeMenu, setActiveMenu] = useState<
    'dashboard' | 'saved' | 'requirements' | 'history' | 'notifications'
  >(initialTab);

  // Requirement Profile State
  const [requirementProfile, setRequirementProfile] = useState({
    budgetMin: 800000,
    budgetMax: 2500000,
    preferredLocation: 'Miami, FL',
    propertyType: 'Residential',
    bedrooms: 3,
    bathrooms: 3,
    amenities: ['Smart Home System', 'Infinity Pool Access', '24/7 Security & Concierge'],
    timeline: '1-3 Months',
    financingStatus: 'Pre-Approved Loan',
    aiAlertsEnabled: true,
  });

  const [profileSavedToast, setProfileSavedToast] = useState(false);
  const [notifSavedToast, setNotifSavedToast] = useState(false);

  // Notification Preferences State
  const [notifPrefs, setNotifPrefs] = useState({
    emailAlerts: true,
    smsAlerts: true,
    whatsAppAlerts: true,
    pushAlerts: true,
    aiPropertyMatch: true,
    priceDropAlerts: true,
    tourReminders: true,
    marketTrends: false,
    agentDirectMessages: true,
  });

  // Mock Inquiries History
  const [inquiries, setInquiries] = useState([
    {
      id: 'inq-1',
      propertyTitle: 'Modern Waterfront Penthouse & Sky Garden',
      propertyImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
      location: 'South Beach, Miami, FL',
      type: 'Private Site Visit',
      agentName: 'Sarah Jenkins',
      agentPhone: '(305) 892-4410',
      date: 'Oct 12, 2026 - 2:00 PM',
      status: 'Tour Completed',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'inq-2',
      propertyTitle: 'Silicon Valley Smart Luxury Villa',
      propertyImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
      location: 'Palo Alto, CA',
      type: 'Video Consultation & Tour',
      agentName: 'Michael Chang',
      agentPhone: '(415) 302-8820',
      date: 'Oct 18, 2026 - 11:30 AM',
      status: 'Tour Confirmed',
      statusColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      id: 'inq-3',
      propertyTitle: 'Cyber-Hub Eco Townhome (3BHK)',
      propertyImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
      location: 'Brickell, Miami, FL',
      type: 'Mortgage & Loan Guidance',
      agentName: 'Sarah Jenkins',
      agentPhone: '(305) 892-4410',
      date: 'Oct 22, 2026 - Pending Time',
      status: 'Pending Agent Callback',
      statusColor: 'bg-amber-50 text-amber-700 border-amber-200',
    },
  ]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSavedToast(true);
    setTimeout(() => setProfileSavedToast(false), 3000);
  };

  const handleSaveNotifs = (e: React.FormEvent) => {
    e.preventDefault();
    setNotifSavedToast(true);
    setTimeout(() => setNotifSavedToast(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Welcome Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
              EstateIntelligence Customer Portal
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-semibold border border-emerald-500/30">
              Verified Buyer Account
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Welcome back, Sarah</h2>
          <p className="text-xs text-stone-400 mt-1">
            Manage your saved properties, requirement profile, tour bookings, and notification alerts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onNavigateToCatalog}
            className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-stone-700 transition-all shadow-xs"
          >
            <Search className="w-3.5 h-3.5 text-indigo-400" />
            <span>Explore Properties</span>
          </button>

          <button
            onClick={onOpenNewInquiry}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:opacity-95 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>AI Assistant Inquiry</span>
          </button>
        </div>
      </div>

      {/* Main Layout Grid: Left Menu Sidebar + Right Content Workspace */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* LEFT CUSTOMER MENU SIDEBAR (Matches attached screenshot style) */}
        <aside className="md:col-span-3 bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden sticky top-24">
          <div className="p-3 border-b border-stone-100 bg-stone-50/50">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 px-3">
              Customer Account
            </span>
          </div>

          <nav className="p-2 space-y-1">
            
            {/* 1. Dashboard */}
            <button
              onClick={() => setActiveMenu('dashboard')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs transition-all relative group ${
                activeMenu === 'dashboard'
                  ? 'bg-indigo-50/80 text-indigo-900 font-extrabold border-r-4 border-indigo-700'
                  : 'text-stone-700 font-semibold hover:bg-stone-100/80 hover:text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutGrid className={`w-4 h-4 ${activeMenu === 'dashboard' ? 'text-indigo-700' : 'text-stone-500'}`} />
                <span>Dashboard</span>
              </div>
            </button>

            {/* 2. Saved Properties */}
            <button
              onClick={() => setActiveMenu('saved')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs transition-all relative group ${
                activeMenu === 'saved'
                  ? 'bg-indigo-50/80 text-indigo-900 font-extrabold border-r-4 border-indigo-700'
                  : 'text-stone-700 font-semibold hover:bg-stone-100/80 hover:text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Heart className={`w-4 h-4 ${activeMenu === 'saved' ? 'text-rose-600' : 'text-stone-500'}`} />
                <span>Saved Properties</span>
              </div>
              <span className="text-[10px] font-extrabold bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full border border-stone-200">
                {savedProperties.length}
              </span>
            </button>

            {/* 3. Requirement Profile */}
            <button
              onClick={() => setActiveMenu('requirements')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs transition-all relative group ${
                activeMenu === 'requirements'
                  ? 'bg-indigo-50/80 text-indigo-900 font-extrabold border-r-4 border-indigo-700'
                  : 'text-stone-700 font-semibold hover:bg-stone-100/80 hover:text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sliders className={`w-4 h-4 ${activeMenu === 'requirements' ? 'text-indigo-700' : 'text-stone-500'}`} />
                <span>Requirement Profile</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </button>

            {/* 4. Inquiry History */}
            <button
              onClick={() => setActiveMenu('history')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs transition-all relative group ${
                activeMenu === 'history'
                  ? 'bg-indigo-50/80 text-indigo-900 font-extrabold border-r-4 border-indigo-700'
                  : 'text-stone-700 font-semibold hover:bg-stone-100/80 hover:text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <History className={`w-4 h-4 ${activeMenu === 'history' ? 'text-indigo-700' : 'text-stone-500'}`} />
                <span>Inquiry History</span>
              </div>
              <span className="text-[10px] font-extrabold bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full border border-stone-200">
                {inquiries.length}
              </span>
            </button>

            {/* 5. Notification Preferences */}
            <button
              onClick={() => setActiveMenu('notifications')}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs transition-all relative group ${
                activeMenu === 'notifications'
                  ? 'bg-indigo-50/80 text-indigo-900 font-extrabold border-r-4 border-indigo-700'
                  : 'text-stone-700 font-semibold hover:bg-stone-100/80 hover:text-stone-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bell className={`w-4 h-4 ${activeMenu === 'notifications' ? 'text-indigo-700' : 'text-stone-500'}`} />
                <span>Notification Preferences</span>
              </div>
            </button>

          </nav>
        </aside>

        {/* RIGHT CONTENT WORKSPACE */}
        <main className="md:col-span-9 space-y-6">
          
          {/* =========================================================
             1. DASHBOARD VIEW CONTENT
             ========================================================= */}
          {activeMenu === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in">
              
              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs">
                  <span className="text-stone-500 text-[11px] font-bold block">Saved Properties</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-black text-stone-900">{savedProperties.length}</span>
                    <Heart className="w-4 h-4 text-rose-500" />
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium mt-1 block">In your wishlist</span>
                </div>

                <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs">
                  <span className="text-stone-500 text-[11px] font-bold block">AI Profile Match</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-black text-emerald-600">96%</span>
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold mt-1 block">14 listings match</span>
                </div>

                <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs">
                  <span className="text-stone-500 text-[11px] font-bold block">Tour Bookings</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-black text-stone-900">1</span>
                    <Calendar className="w-4 h-4 text-indigo-600" />
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium mt-1 block">Scheduled tomorrow</span>
                </div>

                <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs">
                  <span className="text-stone-500 text-[11px] font-bold block">Active Inquiries</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-black text-stone-900">3</span>
                    <History className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium mt-1 block">Agent responses logged</span>
                </div>
              </div>

              {/* Saved Properties Carousel Snippet */}
              <section className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-base font-bold text-stone-900">Saved Wishlist Properties</h3>
                    <p className="text-xs text-stone-500">Quick view of properties saved for comparison.</p>
                  </div>
                  <button
                    onClick={() => setActiveMenu('saved')}
                    className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
                  >
                    <span>View All Saved ({savedProperties.length})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {savedProperties.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {savedProperties.slice(0, 3).map((prop) => (
                      <div
                        key={prop.id}
                        onClick={() => onSelectProperty(prop)}
                        className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer border border-stone-200 shadow-xs hover:border-stone-400 transition-all"
                      >
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/85 via-stone-900/20 to-transparent p-3 flex flex-col justify-end">
                          <span className="text-[10px] font-bold text-amber-300">{prop.priceDisplay}</span>
                          <p className="text-white font-bold text-xs line-clamp-1">{prop.title}</p>
                          <p className="text-[10px] text-stone-300">{prop.locationTag}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                    <p className="text-xs text-stone-500 font-medium">No properties saved in wishlist yet.</p>
                    <button
                      onClick={onNavigateToCatalog}
                      className="mt-3 px-4 py-2 bg-stone-900 text-white font-bold text-xs rounded-xl"
                    >
                      Browse Property Catalog
                    </button>
                  </div>
                )}
              </section>

              {/* Requirement Summary & Inquiries Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Requirement Profile Summary */}
                <section className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <Sliders className="w-4 h-4" />
                      <h3 className="text-xs font-bold uppercase tracking-wider">Requirement Profile</h3>
                    </div>
                    <span className="text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      Active
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[10px] text-stone-400 block font-medium">Target Budget</span>
                      <p className="text-lg font-black text-white">$800k - $2.5M</p>
                    </div>
                    <div className="h-px bg-stone-800" />
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] text-stone-400 block font-medium">Location</span>
                        <p className="font-bold text-stone-200">{requirementProfile.preferredLocation}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-stone-400 block font-medium">Type</span>
                        <p className="font-bold text-stone-200">{requirementProfile.propertyType}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveMenu('requirements')}
                    className="w-full py-2 bg-stone-800 hover:bg-stone-700 text-indigo-300 font-bold text-xs rounded-xl border border-stone-700 transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Update Requirements</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </section>

                {/* Notifications Alert Snippet */}
                <section className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-rose-500 mb-2">
                      <Sparkles className="w-4 h-4 animate-pulse" />
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-900">
                        AI Recommendations
                      </h3>
                    </div>
                    <p className="text-xs font-bold text-stone-900">12 properties match your saved preferences</p>
                    <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                      Gemini AI found 3 newly updated listings in Palo Alto and Miami with higher match scores.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <button
                      onClick={() => setActiveMenu('notifications')}
                      className="text-xs text-stone-500 hover:text-stone-900 font-medium"
                    >
                      Configure Alerts
                    </button>
                    <button
                      onClick={onNavigateToCatalog}
                      className="px-3 py-1.5 bg-stone-900 text-white font-bold text-xs rounded-xl hover:bg-stone-800"
                    >
                      Review Matches
                    </button>
                  </div>
                </section>

              </div>

            </div>
          )}

          {/* =========================================================
             2. SAVED PROPERTIES VIEW CONTENT
             ========================================================= */}
          {activeMenu === 'saved' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-stone-900">Saved Properties Wishlist</h2>
                    <p className="text-xs text-stone-500">
                      Manage and compare properties you have saved for site visits and loan estimation.
                    </p>
                  </div>
                  <button
                    onClick={onNavigateToCatalog}
                    className="flex items-center gap-2 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Browse More Properties</span>
                  </button>
                </div>

                {savedProperties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {savedProperties.map((prop) => (
                      <div
                        key={prop.id}
                        className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden shadow-xs flex flex-col justify-between group hover:border-stone-400 transition-all"
                      >
                        <div
                          className="aspect-[16/9] relative overflow-hidden cursor-pointer"
                          onClick={() => onSelectProperty(prop)}
                        >
                          <img
                            src={prop.image}
                            alt={prop.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-stone-900/90 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                            {prop.propertyType}
                          </div>
                          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs text-stone-900 text-xs font-black px-3 py-1 rounded-full shadow-xs">
                            {prop.priceDisplay}
                          </div>
                          <div className="absolute bottom-3 left-3 bg-emerald-500/90 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>{prop.matchScore}% AI Match</span>
                          </div>
                        </div>

                        <div className="p-4 space-y-3">
                          <div>
                            <h3
                              onClick={() => onSelectProperty(prop)}
                              className="font-bold text-sm text-stone-900 cursor-pointer hover:text-indigo-600 transition-colors line-clamp-1"
                            >
                              {prop.title}
                            </h3>
                            <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-stone-400" />
                              <span>{prop.address}, {prop.city}</span>
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-xs text-stone-600 bg-white p-2.5 rounded-xl border border-stone-200/80">
                            <span><strong>{prop.bedrooms}</strong> Beds</span>
                            <span><strong>{prop.bathrooms}</strong> Baths</span>
                            <span><strong>{prop.sqftDisplay}</strong></span>
                          </div>

                          <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                            <button
                              onClick={() => onSelectProperty(prop)}
                              className="flex-1 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all text-center"
                            >
                              View Details
                            </button>

                            {onRemoveFavorite && (
                              <button
                                onClick={() => onRemoveFavorite(prop.id)}
                                className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 transition-colors"
                                title="Remove from wishlist"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-3 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                    <Heart className="w-10 h-10 text-stone-300 mx-auto" />
                    <p className="text-sm font-bold text-stone-700">Your wishlist is empty</p>
                    <p className="text-xs text-stone-500 max-w-sm mx-auto">
                      Save properties while exploring listings to compare prices, floor plans, and schedule visits.
                    </p>
                    <button
                      onClick={onNavigateToCatalog}
                      className="px-4 py-2 bg-stone-900 text-white font-bold text-xs rounded-xl"
                    >
                      Search Properties
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================
             3. REQUIREMENT PROFILE VIEW CONTENT
             ========================================================= */}
          {activeMenu === 'requirements' && (
            <div className="space-y-6 animate-in fade-in">
              <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6">
                
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div>
                    <h2 className="text-xl font-black text-stone-900">Requirement Profile</h2>
                    <p className="text-xs text-stone-500">
                      Define your target home preferences so Gemini AI can auto-recommend high-match properties.
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    AI Auto-Matching Active
                  </span>
                </div>

                {profileSavedToast && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Requirement Profile saved successfully! Your AI match scoring is updated.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  
                  {/* Budget Min/Max */}
                  <div className="space-y-2">
                    <label className="font-bold text-stone-900 block">Target Budget Range ($ USD)</label>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] text-stone-500">Min Budget</span>
                        <input
                          type="number"
                          value={requirementProfile.budgetMin}
                          onChange={(e) => setRequirementProfile({ ...requirementProfile, budgetMin: Number(e.target.value) })}
                          className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-stone-500">Max Budget</span>
                        <input
                          type="number"
                          value={requirementProfile.budgetMax}
                          onChange={(e) => setRequirementProfile({ ...requirementProfile, budgetMax: Number(e.target.value) })}
                          className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Preferred Location */}
                  <div className="space-y-2">
                    <label className="font-bold text-stone-900 block">Preferred Cities / Locality</label>
                    <select
                      value={requirementProfile.preferredLocation}
                      onChange={(e) => setRequirementProfile({ ...requirementProfile, preferredLocation: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                    >
                      <option value="Miami, FL">Miami, FL (South Beach, Brickell)</option>
                      <option value="Palo Alto, CA">Palo Alto, CA (Silicon Valley)</option>
                      <option value="San Francisco, CA">San Francisco, CA (SoMa, Pacific Heights)</option>
                      <option value="Los Angeles, CA">Los Angeles, CA (Beverly Hills)</option>
                    </select>
                  </div>

                  {/* Property Type */}
                  <div className="space-y-2">
                    <label className="font-bold text-stone-900 block">Property Type</label>
                    <select
                      value={requirementProfile.propertyType}
                      onChange={(e) => setRequirementProfile({ ...requirementProfile, propertyType: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                    >
                      <option value="Residential">Residential Apartment / Condo</option>
                      <option value="Luxury Villa">Luxury Single Family Villa</option>
                      <option value="Waterfront Penthouse">Waterfront Penthouse</option>
                      <option value="Townhome">Modern Eco Townhome</option>
                      <option value="Commercial">Commercial / Mixed-Use</option>
                    </select>
                  </div>

                  {/* Bedrooms & Bathrooms */}
                  <div className="space-y-2">
                    <label className="font-bold text-stone-900 block">Bedrooms & Bathrooms</label>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={requirementProfile.bedrooms}
                        onChange={(e) => setRequirementProfile({ ...requirementProfile, bedrooms: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                      >
                        <option value={1}>1+ Bedrooms</option>
                        <option value={2}>2+ Bedrooms</option>
                        <option value={3}>3+ Bedrooms</option>
                        <option value={4}>4+ Bedrooms</option>
                      </select>
                      <select
                        value={requirementProfile.bathrooms}
                        onChange={(e) => setRequirementProfile({ ...requirementProfile, bathrooms: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                      >
                        <option value={1}>1+ Bathrooms</option>
                        <option value={2}>2+ Bathrooms</option>
                        <option value={3}>3+ Bathrooms</option>
                        <option value={4}>4+ Bathrooms</option>
                      </select>
                    </div>
                  </div>

                  {/* Move-in Timeline */}
                  <div className="space-y-2">
                    <label className="font-bold text-stone-900 block">Expected Move-in Timeline</label>
                    <select
                      value={requirementProfile.timeline}
                      onChange={(e) => setRequirementProfile({ ...requirementProfile, timeline: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                    >
                      <option value="Immediate">Immediate / Within 30 Days</option>
                      <option value="1-3 Months">1 - 3 Months</option>
                      <option value="3-6 Months">3 - 6 Months</option>
                      <option value="Investment">Long-Term Investment</option>
                    </select>
                  </div>

                  {/* Financing Status */}
                  <div className="space-y-2">
                    <label className="font-bold text-stone-900 block">Financing Status</label>
                    <select
                      value={requirementProfile.financingStatus}
                      onChange={(e) => setRequirementProfile({ ...requirementProfile, financingStatus: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                    >
                      <option value="Pre-Approved Loan">Pre-Approved Bank Loan</option>
                      <option value="All Cash Buyer">All-Cash Buyer</option>
                      <option value="Seeking EMI Assistance">Seeking AI Loan Assistance</option>
                    </select>
                  </div>

                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="aiAlerts"
                      checked={requirementProfile.aiAlertsEnabled}
                      onChange={(e) => setRequirementProfile({ ...requirementProfile, aiAlertsEnabled: e.target.checked })}
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <label htmlFor="aiAlerts" className="text-xs text-stone-700 font-bold">
                      Enable AI instant notifications when matching properties are listed
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    <Save className="w-4 h-4 text-emerald-400" />
                    <span>Save Requirement Profile</span>
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* =========================================================
             4. INQUIRY HISTORY VIEW CONTENT
             ========================================================= */}
          {activeMenu === 'history' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
                  <div>
                    <h2 className="text-xl font-black text-stone-900">Inquiry & Tour History</h2>
                    <p className="text-xs text-stone-500">
                      Track your requested site visits, agent messages, and valuation inquiries.
                    </p>
                  </div>
                  <button
                    onClick={onOpenNewInquiry}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-xl text-xs font-bold shadow-xs hover:opacity-95 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Tour Inquiry</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-stone-50 rounded-2xl border border-stone-200 p-4 space-y-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={inq.propertyImage}
                          alt={inq.propertyTitle}
                          className="w-20 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-sm text-stone-900">{inq.propertyTitle}</h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${inq.statusColor}`}>
                              {inq.status}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 mt-0.5">{inq.location}</p>
                          <div className="flex items-center gap-3 text-[11px] text-stone-600 mt-1">
                            <span className="font-semibold text-stone-800">Type: {inq.type}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-stone-400" />
                              {inq.date}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-stone-200">
                        <div className="text-left md:text-right text-xs">
                          <p className="font-bold text-stone-900">{inq.agentName}</p>
                          <p className="text-[11px] text-stone-500">{inq.agentPhone}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={onOpenNewInquiry}
                            className="px-3 py-1.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors flex items-center gap-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                            <span>Message</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* =========================================================
             5. NOTIFICATION PREFERENCES VIEW CONTENT
             ========================================================= */}
          {activeMenu === 'notifications' && (
            <div className="space-y-6 animate-in fade-in">
              <form onSubmit={handleSaveNotifs} className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6">
                
                <div className="border-b border-stone-100 pb-4">
                  <h2 className="text-xl font-black text-stone-900">Notification Preferences</h2>
                  <p className="text-xs text-stone-500">
                    Customize how and when you receive real-time property matches, price changes, and tour reminders.
                  </p>
                </div>

                {notifSavedToast && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Notification settings updated successfully!</span>
                  </div>
                )}

                {/* Delivery Channels */}
                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                    Delivery Channels
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    
                    <label className="flex items-center gap-2.5 p-3 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifPrefs.emailAlerts}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, emailAlerts: e.target.checked })}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="font-bold text-stone-900">Email Alerts</span>
                    </label>

                    <label className="flex items-center gap-2.5 p-3 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifPrefs.smsAlerts}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, smsAlerts: e.target.checked })}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="font-bold text-stone-900">SMS Text</span>
                    </label>

                    <label className="flex items-center gap-2.5 p-3 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifPrefs.whatsAppAlerts}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, whatsAppAlerts: e.target.checked })}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="font-bold text-stone-900">WhatsApp</span>
                    </label>

                    <label className="flex items-center gap-2.5 p-3 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifPrefs.pushAlerts}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, pushAlerts: e.target.checked })}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="font-bold text-stone-900">In-App Push</span>
                    </label>

                  </div>
                </div>

                {/* Alert Categories */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                    Alert Categories
                  </h3>

                  <div className="divide-y divide-stone-100 text-xs">
                    
                    <div className="py-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-stone-900">AI Property Match Recommendations</p>
                        <p className="text-stone-500 text-[11px]">Instant alert when a listing matches over 90% of your requirement profile.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifPrefs.aiPropertyMatch}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, aiPropertyMatch: e.target.checked })}
                        className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="py-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-stone-900">Wishlist Price Drop Alerts</p>
                        <p className="text-stone-500 text-[11px]">Notify immediately if any saved property reduces its asking price.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifPrefs.priceDropAlerts}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, priceDropAlerts: e.target.checked })}
                        className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="py-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-stone-900">Tour & Appointment Reminders</p>
                        <p className="text-stone-500 text-[11px]">Receive reminders 24 hours and 2 hours before scheduled site visits.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifPrefs.tourReminders}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, tourReminders: e.target.checked })}
                        className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                    <div className="py-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-stone-900">Agent Messages & Callback Notifications</p>
                        <p className="text-stone-500 text-[11px]">Alert when assigned real estate agents respond to your inquiries.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifPrefs.agentDirectMessages}
                        onChange={(e) => setNotifPrefs({ ...notifPrefs, agentDirectMessages: e.target.checked })}
                        className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                    </div>

                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    <Save className="w-4 h-4 text-emerald-400" />
                    <span>Save Preferences</span>
                  </button>
                </div>

              </form>
            </div>
          )}

        </main>

      </div>

    </div>
  );
};
