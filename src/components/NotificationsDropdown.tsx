import React, { useState } from 'react';
import { AppNotification } from '../types';
import {
  Bell,
  Check,
  Trash2,
  Sparkles,
  Building2,
  UserPlus,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Send,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { NotificationSkeleton } from './SkeletonLoader';

interface NotificationsDropdownProps {
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onAddNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  onNavigateTab?: (tab: string) => void;
  onSelectPropertyId?: (propertyId: string) => void;
}

export const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll,
  onAddNotification,
  onNavigateTab,
  onSelectPropertyId,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'lead' | 'property' | 'ai'>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [testTitle, setTestTitle] = useState('');
  const [showTestForm, setShowTestForm] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'lead') return n.type === 'lead' || n.type === 'tour';
    if (filter === 'property') return n.type === 'property' || n.type === 'price';
    if (filter === 'ai') return n.type === 'ai';
    return true;
  });

  const getNotificationIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'ai':
        return <Sparkles className="w-4 h-4 text-purple-600" />;
      case 'lead':
        return <UserPlus className="w-4 h-4 text-emerald-600" />;
      case 'tour':
        return <Calendar className="w-4 h-4 text-amber-600" />;
      case 'property':
        return <Building2 className="w-4 h-4 text-blue-600" />;
      case 'price':
        return <AlertCircle className="w-4 h-4 text-rose-600" />;
      default:
        return <ShieldCheck className="w-4 h-4 text-indigo-600" />;
    }
  };

  const handleSimulateRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  const handleSendTestNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testTitle.trim()) return;

    onAddNotification({
      title: testTitle.trim(),
      message: 'New custom notification triggered in real-time.',
      type: 'ai',
      priority: 'high',
      targetTab: 'admin-leads',
    });

    setTestTitle('');
    setShowTestForm(false);
  };

  const handleNotificationClick = (item: AppNotification) => {
    if (!item.read) {
      onMarkAsRead(item.id);
    }
    if (item.propertyId && onSelectPropertyId) {
      onSelectPropertyId(item.propertyId);
      setIsOpen(false);
    } else if (item.targetTab && onNavigateTab) {
      onNavigateTab(item.targetTab);
      setIsOpen(false);
    }
  };

  return (
    <div className="relative inline-block text-left">
      {/* Bell Button Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 border border-stone-200 transition-all duration-200 cursor-pointer group"
        title="Notifications & Alerts"
        id="notifications-bell-trigger"
      >
        <Bell className="w-4 h-4 transition-transform group-hover:rotate-12" />

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-600 text-white text-[10px] font-black items-center justify-center shadow-xs">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </span>
        )}
      </button>

      {/* Notifications Popover Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-stone-900/10 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 mt-3 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-2xl border border-stone-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="p-4 bg-stone-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-sm tracking-tight">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    {unreadCount} Unread
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleSimulateRefresh}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-stone-300 hover:text-white transition-colors text-xs font-semibold"
                  title="Refresh feed"
                >
                  ↻
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-stone-300 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 p-2 bg-stone-50 border-b border-stone-200 text-[11px] font-bold overflow-x-auto">
              {(['all', 'unread', 'lead', 'property', 'ai'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-3 py-1 rounded-xl transition-all capitalize cursor-pointer shrink-0 ${
                    filter === t
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                  }`}
                >
                  {t === 'ai' ? 'AI Alerts' : t}
                </button>
              ))}
            </div>

            {/* Notification Actions Toolbar */}
            <div className="px-4 py-2 bg-stone-100/60 border-b border-stone-200/80 flex items-center justify-between text-[11px]">
              <button
                onClick={onMarkAllAsRead}
                disabled={unreadCount === 0}
                className="text-stone-600 hover:text-stone-900 font-bold flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Mark all read
              </button>

              <button
                onClick={() => setShowTestForm(!showTestForm)}
                className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> + Quick Alert
              </button>

              <button
                onClick={onClearAll}
                disabled={notifications.length === 0}
                className="text-stone-500 hover:text-rose-600 font-bold flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
            </div>

            {/* Custom Alert Input Form */}
            {showTestForm && (
              <form onSubmit={handleSendTestNotification} className="p-3 bg-indigo-50 border-b border-indigo-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Type alert title..."
                  value={testTitle}
                  onChange={(e) => setTestTitle(e.target.value)}
                  className="flex-1 text-xs px-3 py-1.5 bg-white border border-indigo-200 rounded-xl focus:outline-none font-medium"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 shrink-0"
                >
                  <Send className="w-3 h-3" /> Trigger
                </button>
              </form>
            )}

            {/* Notification List Container */}
            <div className="max-h-[340px] overflow-y-auto divide-y divide-stone-100">
              {isLoading ? (
                <NotificationSkeleton />
              ) : filteredNotifications.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
                    <Bell className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-stone-800">No Notifications</p>
                  <p className="text-[11px] text-stone-500">You're all caught up on system alerts.</p>
                </div>
              ) : (
                filteredNotifications.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleNotificationClick(item)}
                    className={`p-3.5 flex items-start gap-3 transition-colors cursor-pointer hover:bg-stone-50 group ${
                      !item.read ? 'bg-indigo-50/40' : 'bg-white'
                    }`}
                  >
                    {/* Icon Container */}
                    <div className="p-2 rounded-xl bg-white border border-stone-200 shadow-2xs shrink-0 mt-0.5">
                      {getNotificationIcon(item.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className={`text-xs font-bold truncate ${!item.read ? 'text-stone-900 font-extrabold' : 'text-stone-700'}`}>
                          {item.title}
                        </p>
                        <span className="text-[10px] text-stone-400 font-semibold shrink-0">
                          {item.timestamp}
                        </span>
                      </div>

                      <p className="text-[11px] text-stone-600 line-clamp-2 mt-0.5 leading-snug">
                        {item.message}
                      </p>

                      <div className="flex items-center justify-between mt-2 text-[10px]">
                        {!item.read && (
                          <span className="inline-flex items-center gap-1 text-indigo-600 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" /> Unread
                          </span>
                        )}
                        <span className="text-stone-400 group-hover:text-stone-800 font-bold ml-auto flex items-center gap-0.5">
                          View <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-2.5 bg-stone-50 border-t border-stone-200 text-center">
              <span className="text-[11px] text-stone-500 font-medium">
                Gemini AI Real-time Event Stream Active
              </span>
            </div>

          </div>
        </>
      )}
    </div>
  );
};
