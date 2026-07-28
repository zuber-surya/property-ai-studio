import React, { useState } from 'react';
import { Edit3, Save, Sparkles, CheckCircle2, Globe, Layout, Layers, FileText } from 'lucide-react';

export const AdminCMSView: React.FC = () => {
  const [cmsContent, setCmsContent] = useState({
    heroBadgeText: 'GEMINI AI-POWERED REAL ESTATE MATCHING',
    heroHeading: 'Discover Luxury Properties Matched to Your Lifestyle',
    heroSubheading: 'Search with natural language or browse verified architectural listings in Miami, Palo Alto, and Austin.',
    announcementBar: '🎉 New Waterfront Condos in South Beach released today! Book tour visits directly.',
    showAnnouncementBar: true,
    featuredTag1: 'Waterfront Penthouse',
    featuredTag2: 'Silicon Valley Villa',
    featuredTag3: 'Smart Eco Home',
  });

  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            Content Management System (CMS)
          </span>
          <h2 className="text-2xl font-black tracking-tight">Portal Landing & Copy Editor</h2>
          <p className="text-xs text-stone-400 mt-1">
            Update customer hero messaging, announcement banners, featured collection tags, and marketing copy.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all shrink-0"
        >
          <Save className="w-4 h-4 text-emerald-400" />
          <span>Publish CMS Changes</span>
        </button>
      </div>

      {savedToast && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>CMS updates published live to the customer portal landing page!</span>
        </div>
      )}

      {/* Main CMS Form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: Hero Copy Settings */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 pb-2 border-b border-stone-100">
            <Layout className="w-5 h-5" />
            <h3 className="font-extrabold text-base text-stone-900">Homepage Hero Copy</h3>
          </div>

          <div className="space-y-3 text-xs font-medium">
            <div>
              <label className="block text-stone-700 font-bold mb-1">Badge Headline</label>
              <input
                type="text"
                value={cmsContent.heroBadgeText}
                onChange={(e) => setCmsContent({ ...cmsContent, heroBadgeText: e.target.value })}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1">Main Headline</label>
              <textarea
                rows={2}
                value={cmsContent.heroHeading}
                onChange={(e) => setCmsContent({ ...cmsContent, heroHeading: e.target.value })}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900 resize-none"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1">Subheading Paragraph</label>
              <textarea
                rows={3}
                value={cmsContent.heroSubheading}
                onChange={(e) => setCmsContent({ ...cmsContent, heroSubheading: e.target.value })}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Banners & Featured Tags */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 pb-2 border-b border-stone-100">
            <Globe className="w-5 h-5" />
            <h3 className="font-extrabold text-base text-stone-900">Announcement & Featured Categories</h3>
          </div>

          <div className="space-y-4 text-xs font-medium">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-stone-700 font-bold">Top Announcement Bar</label>
                <input
                  type="checkbox"
                  checked={cmsContent.showAnnouncementBar}
                  onChange={(e) => setCmsContent({ ...cmsContent, showAnnouncementBar: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
              </div>
              <input
                type="text"
                value={cmsContent.announcementBar}
                onChange={(e) => setCmsContent({ ...cmsContent, announcementBar: e.target.value })}
                className="w-full px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-stone-100">
              <label className="block text-stone-700 font-bold">Featured Collection Pill Tags</label>
              <div className="grid grid-cols-1 gap-2">
                <input
                  type="text"
                  value={cmsContent.featuredTag1}
                  onChange={(e) => setCmsContent({ ...cmsContent, featuredTag1: e.target.value })}
                  className="px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                />
                <input
                  type="text"
                  value={cmsContent.featuredTag2}
                  onChange={(e) => setCmsContent({ ...cmsContent, featuredTag2: e.target.value })}
                  className="px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                />
                <input
                  type="text"
                  value={cmsContent.featuredTag3}
                  onChange={(e) => setCmsContent({ ...cmsContent, featuredTag3: e.target.value })}
                  className="px-3 py-2 border border-stone-200 rounded-xl bg-stone-50 font-bold text-stone-900"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold text-xs shadow-md transition-colors"
            >
              Save All CMS Settings
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
