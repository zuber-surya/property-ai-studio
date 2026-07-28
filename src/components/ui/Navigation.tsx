import React from 'react';
import { ChevronRight } from 'lucide-react';

// Tabs
export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'pills' | 'underline';
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'pills',
}) => {
  return (
    <div
      className={`flex items-center gap-1 overflow-x-auto ${
        variant === 'pills'
          ? 'p-1 bg-stone-100 rounded-2xl border border-stone-200'
          : 'border-b border-stone-200'
      }`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              variant === 'pills'
                ? isActive
                  ? 'bg-stone-900 text-white rounded-xl shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 rounded-xl'
                : isActive
                ? 'text-stone-900 border-b-2 border-stone-900 pb-3'
                : 'text-stone-500 hover:text-stone-800 pb-3'
            }`}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isActive ? 'bg-stone-700 text-white' : 'bg-stone-200 text-stone-700'
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

// Breadcrumbs
export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center gap-2 text-xs font-bold text-stone-500">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />}
            {isLast ? (
              <span className="text-stone-900 font-extrabold">{item.label}</span>
            ) : (
              <button
                onClick={item.onClick}
                className="hover:text-stone-900 hover:underline cursor-pointer"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

// Navbar Container
export interface NavbarProps {
  brand: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({ brand, actions, children }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-6">
        {brand}
        {children}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </header>
  );
};
