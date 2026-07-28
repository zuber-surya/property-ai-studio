import React from 'react';
import {
  LayoutGrid,
  Building2,
  Users,
  Briefcase,
  UserCheck,
  Bot,
  Edit3,
  BarChart3,
  Bell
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

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <aside className="w-full md:w-64 bg-[#f8f9fd] border-r border-slate-200/80 min-h-[calc(100vh-65px)] p-4 shrink-0 font-sans">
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
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 text-left ${
                isActive
                  ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <IconComponent
                className={`w-5 h-5 shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-800'
                }`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
