import React, { useState, useMemo } from 'react';
import { Property, FilterState, Lead, CRMTask, User } from './types';
import { PROPERTIES_DATA } from './data/properties';
import { INITIAL_LEADS, INITIAL_TASKS } from './data/leads';

import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { PropertyFilters } from './components/PropertyFilters';
import { PropertyGrid } from './components/PropertyGrid';
import { PropertyDetails } from './components/PropertyDetails';
import { AIChatbot } from './components/AIChatbot';
import { AddLeadModal } from './components/AddLeadModal';
import { ScheduleVisitModal } from './components/ScheduleVisitModal';
import { AILoanAnalysisModal } from './components/AILoanAnalysisModal';
import { Footer } from './components/Footer';

// Admin Components matching attached HTMLs
import { AdminDashboard } from './components/AdminDashboard';
import { AdminPropertiesView } from './components/AdminPropertiesView';
import { AdminPropertyEditor } from './components/AdminPropertyEditor';
import { AdminLeadDetailView } from './components/AdminLeadDetailView';
import { AdminAIConfigView } from './components/AdminAIConfigView';

// Customer Dashboard matching attached HTML #1
import { CustomerDashboardView } from './components/CustomerDashboardView';
import { LoginPage } from './components/LoginPage';

const INITIAL_FILTERS: FilterState = {
  propertyTypes: [],
  priceMin: null,
  priceMax: null,
  bedrooms: null,
  location: '',
  amenities: [],
  searchQuery: '',
  sortBy: 'ai-match',
};

// Default Customer User
const DEFAULT_CUSTOMER_USER: User = {
  id: 'usr-cust-1',
  name: 'Sarah Jenkins',
  email: 'sarah.j@example.com',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  title: 'Verified Home Buyer',
};

export function App() {
  // Current Authenticated User State
  const [currentUser, setCurrentUser] = useState<User | null>(DEFAULT_CUSTOMER_USER);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Active Admin Tab
  const [activeAdminTab, setActiveAdminTab] = useState<
    'admin-dashboard' | 'admin-properties' | 'admin-editor' | 'admin-leads' | 'admin-aiconfig'
  >('admin-dashboard');

  // Active Customer Tab
  const [activeCustomerTab, setActiveCustomerTab] = useState<
    'customer-dashboard' | 'properties' | 'saved' | 'inquiries'
  >('customer-dashboard');

  // Selected property for editing (Admin) or viewing (Customer)
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // App Datasets
  const [properties, setProperties] = useState<Property[]>(PROPERTIES_DATA);
  const [favorites, setFavorites] = useState<string[]>(['prop-1', 'prop-2']);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [tasks, setTasks] = useState<CRMTask[]>(INITIAL_TASKS);

  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  const [aiSearchQuery, setAiSearchQuery] = useState<string>('');
  const [aiExtractedIntent, setAiExtractedIntent] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Modals
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [scheduleVisitProperty, setScheduleVisitProperty] = useState<Property | null>(null);

  const [loanAnalysisProperty, setLoanAnalysisProperty] = useState<Property | null>(null);
  const [loanParams, setLoanParams] = useState({ downPayment: 0, interestRate: 6.5, tenureYears: 30 });

  const isAdmin = currentUser?.role === 'admin';

  // Toggle Favorite
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: string) => favorites.includes(id);

  // Natural Language AI Property Search Handler
  const handleAISearch = async (query: string) => {
    setIsSearching(true);
    setAiSearchQuery(query);

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();

      if (data.success && data.data) {
        const { extractedIntent, filters: extractedFilters, matchedProperties } = data.data;
        if (extractedIntent) setAiExtractedIntent(extractedIntent);

        // Update properties with AI match scores
        if (Array.isArray(matchedProperties)) {
          setProperties((prev) =>
            prev.map((p) => {
              const matched = matchedProperties.find((m: any) => m.id === p.id);
              return {
                ...p,
                matchScore: matched?.matchScore ? Math.min(99, Math.max(50, matched.matchScore)) : p.matchScore,
              };
            })
          );
        }

        // Apply extracted filters if any
        if (extractedFilters) {
          setFilters((prev) => ({
            ...prev,
            priceMax: extractedFilters.priceMax || prev.priceMax,
            bedrooms: extractedFilters.bedrooms || prev.bedrooms,
            sortBy: 'ai-match',
          }));
        }
      }
    } catch (err) {
      console.error('AI search failed:', err);
    } finally {
      setIsSearching(false);
    }
  };

  // Filtered Properties for Customer View
  const filteredProperties = useMemo(() => {
    let result = properties.filter((p) => {
      if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(p.propertyType)) {
        return false;
      }
      if (filters.priceMin !== null && p.price < filters.priceMin) {
        return false;
      }
      if (filters.priceMax !== null && p.price > filters.priceMax) {
        return false;
      }
      if (filters.bedrooms !== null && p.bedrooms < filters.bedrooms) {
        return false;
      }
      if (filters.location) {
        const loc = filters.location.toLowerCase();
        const matchesLoc =
          p.city.toLowerCase().includes(loc) ||
          p.state.toLowerCase().includes(loc) ||
          p.locationTag.toLowerCase().includes(loc) ||
          p.address.toLowerCase().includes(loc);
        if (!matchesLoc) return false;
      }
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesQ =
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.locationTag.toLowerCase().includes(q);
        if (!matchesQ) return false;
      }
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((a) => p.amenities.includes(a));
        if (!hasAllAmenities) return false;
      }
      return true;
    });

    return result.sort((a, b) => {
      if (filters.sortBy === 'ai-match') {
        return b.matchScore - a.matchScore;
      }
      if (filters.sortBy === 'price-asc') {
        return a.price - b.price;
      }
      if (filters.sortBy === 'price-desc') {
        return b.price - a.price;
      }
      return 0;
    });
  }, [properties, filters]);

  // Saved Wishlist Properties
  const savedPropertiesList = useMemo(() => {
    return properties.filter((p) => favorites.includes(p.id));
  }, [properties, favorites]);

  // Save or Update Property (Admin)
  const handleSaveProperty = (propData: Partial<Property>) => {
    if (propData.id && properties.some((p) => p.id === propData.id)) {
      setProperties((prev) =>
        prev.map((p) => (p.id === propData.id ? { ...p, ...propData } : p))
      );
    } else {
      const newProp: Property = {
        id: propData.id || `prop-${Date.now()}`,
        title: propData.title || 'New Luxury Listing',
        price: propData.price || 1200000,
        priceDisplay: propData.priceDisplay || '$1,200,000',
        estimatedMonthly: 6200,
        address: '100 Sunset Boulevard',
        city: 'Miami',
        state: 'FL',
        locationTag: 'South Beach',
        bedrooms: propData.bedrooms || 3,
        bathrooms: propData.bathrooms || 3,
        sqft: propData.sqft || 2400,
        sqftDisplay: `${propData.sqft || 2400} sq ft`,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'],
        matchScore: 95,
        featured: propData.featured || false,
        propertyType: 'Residential',
        amenities: ['Smart Home System', 'Infinity Pool Access'],
        description: propData.description || 'Newly added property listing.',
        floorPlanAvailable: true,
        agent: {
          id: 'agent-1',
          name: 'Sarah Jenkins',
          title: 'Senior Luxury Director',
          rating: 4.9,
          reviewsCount: 128,
          phone: '(305) 892-4410',
          email: 'sarah.j@estateintel.com',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        },
        nearbyLandmarks: { schools: [], parks: [], transit: [] },
      };
      setProperties((prev) => [newProp, ...prev]);
    }
  };

  const handleDeleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  // Lead Handler
  const handleAddLead = (leadData: Omit<Lead, 'id' | 'createdAt' | 'avatar'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      createdAt: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  if (isLoginModalOpen) {
    return (
      <LoginPage
        onLogin={(user) => {
          setCurrentUser(user);
          setIsLoginModalOpen(false);
          if (user.role === 'admin') {
            setActiveAdminTab('admin-dashboard');
          } else {
            setActiveCustomerTab('customer-dashboard');
          }
        }}
        onCancel={() => setIsLoginModalOpen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col selection:bg-stone-900 selection:text-white">
      
      {/* Header Bar */}
      <Header
        currentUser={currentUser}
        activeAdminTab={activeAdminTab}
        setActiveAdminTab={(tab) => {
          setActiveAdminTab(tab);
          setEditingProperty(null);
        }}
        activeCustomerTab={activeCustomerTab}
        setActiveCustomerTab={(tab) => {
          setActiveCustomerTab(tab);
          setSelectedProperty(null);
        }}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          setActiveCustomerTab('customer-dashboard');
        }}
        onOpenAddLead={() => setIsAddLeadOpen(true)}
        onToggleAIChat={() => setIsAIChatOpen(!isAIChatOpen)}
        favoritesCount={favorites.length}
        globalSearch={filters.searchQuery}
        setGlobalSearch={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
        onSearchSubmit={(e) => {
          e.preventDefault();
          setActiveCustomerTab('properties');
          setSelectedProperty(null);
        }}
      />

      {/* Main Container - STRICT ROLE ISOLATION */}
      <main className="flex-grow">
        
        {isAdmin ? (
          /* ====================================
             ADMIN PAGES ONLY (WHEN ADMIN LOGGED IN)
             ==================================== */
          <>
            {activeAdminTab === 'admin-dashboard' && (
              <AdminDashboard
                onNavigateToProperties={() => setActiveAdminTab('admin-properties')}
                onNavigateToLeads={() => setActiveAdminTab('admin-leads')}
                onNavigateToAIConfig={() => setActiveAdminTab('admin-aiconfig')}
                onSelectLeadDetail={() => setActiveAdminTab('admin-leads')}
              />
            )}

            {activeAdminTab === 'admin-properties' && (
              <AdminPropertiesView
                properties={properties}
                onOpenEditor={(prop) => {
                  setEditingProperty(prop);
                  setActiveAdminTab('admin-editor');
                }}
                onDeleteProperty={handleDeleteProperty}
              />
            )}

            {activeAdminTab === 'admin-editor' && (
              <AdminPropertyEditor
                property={editingProperty}
                onBack={() => setActiveAdminTab('admin-properties')}
                onSaveProperty={handleSaveProperty}
              />
            )}

            {activeAdminTab === 'admin-leads' && (
              <AdminLeadDetailView
                onBack={() => setActiveAdminTab('admin-dashboard')}
              />
            )}

            {activeAdminTab === 'admin-aiconfig' && (
              <AdminAIConfigView />
            )}
          </>
        ) : (
          /* ========================================
             CUSTOMER PAGES ONLY (WHEN CUSTOMER LOGGED IN)
             ======================================== */
          <>
            {selectedProperty ? (
              /* Selected Property View */
              <PropertyDetails
                property={selectedProperty}
                onBack={() => setSelectedProperty(null)}
                isFavorite={isFavorite(selectedProperty.id)}
                onToggleFavorite={toggleFavorite}
                onScheduleVisit={(p) => setScheduleVisitProperty(p)}
                onOpenLoanAnalysis={(p, down, rate, tenure) => {
                  setLoanAnalysisProperty(p);
                  setLoanParams({ downPayment: down, interestRate: rate, tenureYears: tenure });
                }}
                similarProperties={properties.filter((p) => p.id !== selectedProperty.id)}
                onSelectProperty={(p) => setSelectedProperty(p)}
              />
            ) : activeCustomerTab === 'customer-dashboard' ? (
              /* Customer Account Dashboard */
              <CustomerDashboardView
                savedProperties={savedPropertiesList}
                onSelectProperty={(p) => setSelectedProperty(p)}
                onNavigateToCatalog={() => setActiveCustomerTab('properties')}
                onOpenNewInquiry={() => setIsAIChatOpen(true)}
              />
            ) : activeCustomerTab === 'saved' ? (
              /* Saved Wishlist Properties View */
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-stone-900">Your Saved Wishlist</h2>
                    <p className="text-xs text-stone-500">
                      {savedPropertiesList.length} properties saved for comparison & tour scheduling.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveCustomerTab('properties')}
                    className="px-4 py-2 bg-stone-900 text-white font-bold text-xs rounded-xl"
                  >
                    Find More Properties
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {savedPropertiesList.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProperty(p)}
                      className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs cursor-pointer group hover:border-stone-400 transition-all"
                    >
                      <div className="aspect-[4/3] overflow-hidden relative">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-black text-stone-900">
                          {p.priceDisplay}
                        </div>
                      </div>
                      <div className="p-4 space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">{p.title}</h4>
                        <p className="text-xs text-stone-500">{p.locationTag}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Customer Natural Language Property Catalog & Search */
              <div>
                {/* Hero AI Search Header */}
                <HeroSearch onSearch={handleAISearch} isLoading={isSearching} />

                {/* Properties Search & Inventory Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Left Filter Sidebar */}
                    <div className="lg:col-span-1">
                      <PropertyFilters
                        filters={filters}
                        onFilterChange={(updated) => setFilters((prev) => ({ ...prev, ...updated }))}
                        onResetFilters={() => {
                          setFilters(INITIAL_FILTERS);
                          setAiSearchQuery('');
                          setAiExtractedIntent('');
                        }}
                        totalMatches={filteredProperties.length}
                      />
                    </div>

                    {/* Right Results Grid */}
                    <div className="lg:col-span-3">
                      <PropertyGrid
                        properties={filteredProperties}
                        filters={filters}
                        onFilterChange={(updated) => setFilters((prev) => ({ ...prev, ...updated }))}
                        onResetFilters={() => {
                          setFilters(INITIAL_FILTERS);
                          setAiSearchQuery('');
                          setAiExtractedIntent('');
                        }}
                        isFavorite={isFavorite}
                        onToggleFavorite={toggleFavorite}
                        onSelectProperty={(p) => setSelectedProperty(p)}
                        onOpenEMICalculator={(p) => {
                          setLoanAnalysisProperty(p);
                          setLoanParams({ downPayment: Math.round(p.price * 0.2), interestRate: 6.5, tenureYears: 30 });
                        }}
                        onOpenAIChat={() => setIsAIChatOpen(true)}
                        aiSearchQuery={aiSearchQuery}
                        aiExtractedIntent={aiExtractedIntent}
                      />
                    </div>

                  </div>
                </div>
              </div>
            )}
          </>
        )}

      </main>

      {/* Floating AI Chatbot Overlay */}
      <AIChatbot
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
      />

      {/* Add Lead Modal */}
      <AddLeadModal
        isOpen={isAddLeadOpen}
        onClose={() => setIsAddLeadOpen(false)}
        onAddLead={handleAddLead}
      />

      {/* Schedule Tour Visit Modal */}
      <ScheduleVisitModal
        property={scheduleVisitProperty}
        isOpen={Boolean(scheduleVisitProperty)}
        onClose={() => setScheduleVisitProperty(null)}
      />

      {/* AI Financial Loan Breakdown Modal */}
      <AILoanAnalysisModal
        property={loanAnalysisProperty}
        downPayment={loanParams.downPayment}
        interestRate={loanParams.interestRate}
        tenureYears={loanParams.tenureYears}
        isOpen={Boolean(loanAnalysisProperty)}
        onClose={() => setLoanAnalysisProperty(null)}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
