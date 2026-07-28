import React, { useState } from 'react';
import {
  LayoutGrid,
  Building2,
  Users,
  Briefcase,
  UserCheck,
  Bot,
  Edit3,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';

export type AdminTab =
  | 'admin-dashboard'
  | 'admin-properties'
  | 'admin-leads'
  | 'admin-agents'
  | 'admin-users'
  | 'admin-aiconfig'
  | 'admin-cms'
  | 'admin-reports'
  | 'admin-notifications';

interface AdminSidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const ADMIN_MENU_ITEMS = [
  { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'admin-properties', label: 'Properties', icon: Building2 },
  { id: 'admin-leads', label: 'Leads', icon: UserCheck },
  { id: 'admin-agents', label: 'Agents', icon: Briefcase },
  { id: 'admin-users', label: 'Users', icon: Users },
  { id: 'admin-aiconfig', label: 'AI Configuration', icon: Bot },
  { id: 'admin-cms', label: 'CMS', icon: Edit3 },
  { id: 'admin-reports', label: 'Reports', icon: BarChart3 },
  { id: 'admin-notifications', label: 'Notification Rules', icon: Bell },
] as const;

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  onSelectTab,
  isCollapsed: externalIsCollapsed,
  onToggleCollapse,
}) => {
  const [internalIsCollapsed, setInternalIsCollapsed] = useState(false);

  const isCollapsed = externalIsCollapsed ?? internalIsCollapsed;

  const handleToggle = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    } else {
      setInternalIsCollapsed(!internalIsCollapsed);
    }
  };

  return (
    <aside
      className={`bg-[#f8f9fd] border-r border-slate-200/80 min-h-[calc(100vh-65px)] p-3 shrink-0 font-sans transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-full md:w-20' : 'w-full md:w-64'
      }`}
    >
      {/* Sidebar Header & Toggle Menu Control */}
      <div
        className={`flex items-center mb-4 pb-3 border-b border-slate-200/60 ${
          isCollapsed ? 'justify-center px-0' : 'justify-between px-2'
        }`}
      >
        {!isCollapsed && (
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Navigation
          </span>
        )}

        <button
          onClick={handleToggle}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-all cursor-pointer border border-transparent hover:border-slate-300/80 group flex items-center justify-center"
          title={isCollapsed ? 'Expand Sidebar Menu' : 'Collapse Sidebar to Icons Only'}
          aria-label={isCollapsed ? 'Expand Sidebar Menu' : 'Collapse Sidebar to Icons Only'}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-5 h-5 text-blue-600 transition-transform group-hover:scale-110" />
          ) : (
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 group-hover:text-slate-900">
              <PanelLeftClose className="w-5 h-5 text-slate-500 group-hover:text-blue-600" />
            </div>
          )}
        </button>
      </div>

      {/* Menu Options List */}
      <div className="space-y-1.5">
        {ADMIN_MENU_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isActive =
            activeTab === item.id ||
            (item.id === 'admin-properties' && activeTab === ('admin-editor' as any));

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id as AdminTab)}
              title={item.label}
              className={`w-full flex items-center gap-3.5 rounded-xl font-bold text-sm transition-all duration-200 text-left cursor-pointer group ${
                isCollapsed
                  ? 'justify-center p-3.5'
                  : 'px-4 py-3'
              } ${
                isActive
                  ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/15'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <IconComponent
                className={`w-5 h-5 shrink-0 transition-transform ${
                  isActive
                    ? 'text-white scale-105'
                    : 'text-slate-500 group-hover:text-slate-900 group-hover:scale-105'
                }`}
              />

              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </div>
    </aside>
  );
};

