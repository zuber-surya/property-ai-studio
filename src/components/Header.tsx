import React, { useState } from 'react';
import { User, AppNotification } from '../types';
import { NotificationsDropdown } from './NotificationsDropdown';
import {
  Building2,
  Users,
  CheckSquare,
  BarChart3,
  Sparkles,
  UserPlus,
  Bell,
  Search,
  ChevronDown,
  ShieldCheck,
  Heart,
  Briefcase,
  LogOut,
  Sliders,
  LayoutDashboard,
  Bot
} from 'lucide-react';

interface HeaderProps {
  currentUser: User | null;
  activeAdminTab:
    | 'admin-dashboard'
    | 'admin-properties'
    | 'admin-editor'
    | 'admin-leads'
    | 'admin-agents'
    | 'admin-users'
    | 'admin-aiconfig'
    | 'admin-cms'
    | 'admin-reports'
    | 'admin-notifications';
  setActiveAdminTab: (
    tab:
      | 'admin-dashboard'
      | 'admin-properties'
      | 'admin-editor'
      | 'admin-leads'
      | 'admin-agents'
      | 'admin-users'
      | 'admin-aiconfig'
      | 'admin-cms'
      | 'admin-reports'
      | 'admin-notifications'
  ) => void;
  activeCustomerTab: 'customer-dashboard' | 'properties' | 'saved' | 'requirements' | 'history' | 'notifications';
  setActiveCustomerTab: (tab: 'customer-dashboard' | 'properties' | 'saved' | 'requirements' | 'history' | 'notifications') => void;
  onOpenLoginModal: () => void;
  onLogout: () => void;
  onOpenAddLead: () => void;
  onToggleAIChat: () => void;
  favoritesCount: number;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  notifications: AppNotification[];
  onMarkNotificationAsRead: (id: string) => void;
  onMarkAllNotificationsAsRead: () => void;
  onClearAllNotifications: () => void;
  onAddNotification: (n: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  onSelectPropertyId?: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  activeAdminTab,
  setActiveAdminTab,
  activeCustomerTab,
  setActiveCustomerTab,
  onOpenLoginModal,
  onLogout,
  onOpenAddLead,
  onToggleAIChat,
  favoritesCount,
  globalSearch,
  setGlobalSearch,
  onSearchSubmit,
  notifications,
  onMarkNotificationAsRead,
  onMarkAllNotificationsAsRead,
  onClearAllNotifications,
  onAddNotification,
  onSelectPropertyId,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [showNotifications, setShowNotifications] = useState(false);

  const isAdmin = currentUser?.role === 'admin';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (isAdmin) setActiveAdminTab('admin-dashboard');
                else setActiveCustomerTab('customer-dashboard');
              }}
              className="flex items-center gap-2.5 text-left group"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform ${
                  isAdmin
                    ? 'bg-gradient-to-tr from-stone-950 via-stone-900 to-indigo-950'
                    : 'bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600'
                }`}
              >
                {isAdmin ? (
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                ) : (
                  <Building2 className="w-5 h-5 text-white" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg text-stone-900 tracking-tight">
                    {isAdmin ? 'PropVista CRM' : 'EstateIntelligence'}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${
                      isAdmin
                        ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {isAdmin ? 'ADMIN PORTAL' : 'CUSTOMER'}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 font-medium hidden sm:block">
                  {isAdmin ? 'Agent & System Admin Workspace' : 'Smart Real Estate & Wishlist'}
                </p>
              </div>
            </button>
          </div>

          {/* Navigation Links - Role Restricted */}
          <nav className="hidden md:flex items-center gap-1">
            {isAdmin ? (
              /* ADMIN-ONLY NAVIGATION */
              <>
                <button
                  onClick={() => setActiveAdminTab('admin-dashboard')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeAdminTab === 'admin-dashboard'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Command Center
                </button>

                <button
                  onClick={() => setActiveAdminTab('admin-properties')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeAdminTab === 'admin-properties' || activeAdminTab === 'admin-editor'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  Property Inventory
                </button>

                <button
                  onClick={() => setActiveAdminTab('admin-leads')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeAdminTab === 'admin-leads'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Leads & CRM
                </button>

                <button
                  onClick={() => setActiveAdminTab('admin-aiconfig')}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeAdminTab === 'admin-aiconfig'
                      ? 'bg-purple-900 text-white shadow-xs'
                      : 'text-purple-700 hover:text-purple-900 hover:bg-purple-50'
                  }`}
                >
                  <Bot className="w-4 h-4 text-purple-400" />
                  AI Chatbot Config
                </button>
              </>
            ) : (
              /* CUSTOMER-ONLY NAVIGATION */
              <>
                <button
                  onClick={() => setActiveCustomerTab('customer-dashboard')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCustomerTab === 'customer-dashboard'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </button>

                <button
                  onClick={() => setActiveCustomerTab('properties')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCustomerTab === 'properties'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Search className="w-4 h-4" />
                  Explore
                </button>

                <button
                  onClick={() => setActiveCustomerTab('saved')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCustomerTab === 'saved'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Heart className="w-4 h-4 text-rose-500" />
                  Saved ({favoritesCount})
                </button>

                <button
                  onClick={() => setActiveCustomerTab('requirements')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCustomerTab === 'requirements'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Sliders className="w-4 h-4 text-indigo-500" />
                  Requirement Profile
                </button>

                <button
                  onClick={() => setActiveCustomerTab('history')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCustomerTab === 'history'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  Inquiry History
                </button>
              </>
            )}
          </nav>

          {/* Right Actions & Auth Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Customer Search Bar in Header */}
            {!isAdmin && (
              <form onSubmit={onSearchSubmit} className="relative hidden xl:block w-48">
                <input
                  type="text"
                  placeholder="Search location..."
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-stone-100 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium"
                />
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </form>
            )}

            {/* AI Assistant Button */}
            <button
              onClick={onToggleAIChat}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white text-xs font-bold shadow-xs hover:opacity-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span className="hidden sm:inline">AI Assistant</span>
            </button>

            {/* Notifications Popover Dropdown */}
            <NotificationsDropdown
              notifications={notifications}
              onMarkAsRead={onMarkNotificationAsRead}
              onMarkAllAsRead={onMarkAllNotificationsAsRead}
              onClearAll={onClearAllNotifications}
              onAddNotification={onAddNotification}
              onNavigateTab={(tab) => {
                if (isAdmin) setActiveAdminTab(tab as any);
                else setActiveCustomerTab(tab as any);
              }}
              onSelectPropertyId={onSelectPropertyId}
            />


            {/* Add Lead CTA for Admin */}
            {isAdmin && (
              <button
                onClick={onOpenAddLead}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5 text-emerald-400" />
                <span>Add Lead</span>
              </button>
            )}

            {/* User Profile / Login Dropdown */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-stone-100 transition-colors border border-stone-200 bg-stone-50"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-400"
                  />
                  <div className="text-left hidden lg:block">
                    <span className="text-xs font-bold text-stone-900 block leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">
                      {currentUser.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-stone-200 p-2 z-50 animate-in fade-in zoom-in-95">
                    <div className="p-3 bg-stone-50 rounded-xl mb-2 border border-stone-100">
                      <p className="text-xs font-bold text-stone-900">{currentUser.name}</p>
                      <p className="text-[11px] text-stone-500">{currentUser.email}</p>
                      <span className="inline-block mt-1 text-[10px] font-extrabold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md">
                        Role: {currentUser.role.toUpperCase()}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onOpenLoginModal();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-stone-700 hover:bg-stone-100 rounded-xl flex items-center justify-between"
                    >
                      <span>Switch Account Role</span>
                      <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    </button>

                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl flex items-center justify-between mt-1"
                    >
                      <span>Sign Out</span>
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenLoginModal}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Log In</span>
              </button>
            )}

          </div>

        </div>
      </div>

      {/* Mobile Tab bar */}
      <div className="md:hidden border-t border-stone-200 bg-stone-50 px-4 py-2 flex items-center justify-around text-xs font-bold text-stone-700">
        {isAdmin ? (
          <>
            <button
              onClick={() => setActiveAdminTab('admin-dashboard')}
              className={`px-3 py-1.5 rounded-xl ${
                activeAdminTab === 'admin-dashboard' ? 'bg-stone-900 text-white' : ''
              }`}
            >
              Command
            </button>
            <button
              onClick={() => setActiveAdminTab('admin-properties')}
              className={`px-3 py-1.5 rounded-xl ${
                activeAdminTab === 'admin-properties' ? 'bg-stone-900 text-white' : ''
              }`}
            >
              Inventory
            </button>
            <button
              onClick={() => setActiveAdminTab('admin-leads')}
              className={`px-3 py-1.5 rounded-xl ${
                activeAdminTab === 'admin-leads' ? 'bg-stone-900 text-white' : ''
              }`}
            >
              Leads
            </button>
            <button
              onClick={() => setActiveAdminTab('admin-aiconfig')}
              className={`px-3 py-1.5 rounded-xl ${
                activeAdminTab === 'admin-aiconfig' ? 'bg-purple-900 text-white' : ''
              }`}
            >
              AI Config
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setActiveCustomerTab('customer-dashboard')}
              className={`px-3 py-1.5 rounded-xl ${
                activeCustomerTab === 'customer-dashboard' ? 'bg-stone-900 text-white' : ''
              }`}
            >
              Portal
            </button>
            <button
              onClick={() => setActiveCustomerTab('properties')}
              className={`px-3 py-1.5 rounded-xl ${
                activeCustomerTab === 'properties' ? 'bg-stone-900 text-white' : ''
              }`}
            >
              Search
            </button>
            <button
              onClick={() => setActiveCustomerTab('saved')}
              className={`px-3 py-1.5 rounded-xl ${
                activeCustomerTab === 'saved' ? 'bg-stone-900 text-white' : ''
              }`}
            >
              Wishlist ({favoritesCount})
            </button>
          </>
        )}
      </div>
    </header>
  );
};
