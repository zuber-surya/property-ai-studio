import React, { useState, useEffect } from 'react';
import { Property, PropertyStatus } from '../types';
import {
  ArrowLeft,
  Sparkles,
  Save,
  X,
  Eye,
  CheckCircle2,
  Image as ImageIcon,
  MapPin,
  List,
  Sliders
} from 'lucide-react';

interface AdminPropertyEditorProps {
  property: Property | null;
  onBack: () => void;
  onSaveProperty: (property: Partial<Property>) => void;
}

export const AdminPropertyEditor: React.FC<AdminPropertyEditorProps> = ({
  property,
  onBack,
  onSaveProperty,
}) => {
  const [title, setTitle] = useState(property?.title || 'Lumina Sky Penthouse');
  const [description, setDescription] = useState(
    property?.description ||
      'An architectural masterpiece rising above the city skyline. This 5,400 sq. ft. penthouse features floor-to-ceiling glass walls, a private infinity pool, and 360-degree views of the metropolis.'
  );
  const [price, setPrice] = useState(property?.price || 8450000);
  const [sqft, setSqft] = useState(property?.sqft || 5420);
  const [bedrooms, setBedrooms] = useState(property?.bedrooms || 4);
  const [bathrooms, setBathrooms] = useState(property?.bathrooms || 4.5);
  const [parking, setParking] = useState(2);
  const [status, setStatus] = useState<PropertyStatus>('Published');
  const [isFeatured, setIsFeatured] = useState(property?.featured || true);
  const [isSold, setIsSold] = useState(false);
  const [isOnHold, setIsOnHold] = useState(false);
  const [isArchived, setIsArchived] = useState(false);

  const [activeEditorTab, setActiveEditorTab] = useState<
    'basic' | 'media' | 'amenities' | 'location' | 'status'
  >('basic');

  const [showToast, setShowToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProperty({
      id: property?.id || `prop-${Date.now()}`,
      title,
      description,
      price,
      priceDisplay: `$${price.toLocaleString()}`,
      sqft,
      sqftDisplay: `${sqft.toLocaleString()} sq ft`,
      bedrooms,
      bathrooms,
      featured: isFeatured,
    });
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onBack();
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 right-6 z-50 bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-stone-800 flex items-center gap-3 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <div className="text-xs">
            <p className="font-bold">Listing Saved Successfully</p>
            <p className="text-stone-400 text-[11px]">Changes are now live across CRM channels.</p>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors mb-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Property Inventory</span>
          </button>
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">
            {property ? `Edit Listing: ${property.title}` : 'Add New Property Listing'}
          </h2>
        </div>

        {/* Status Toggle Buttons */}
        <div className="flex bg-stone-100 p-1 rounded-2xl border border-stone-200 text-xs font-bold">
          {(['Draft', 'Pending Approval', 'Published'] as PropertyStatus[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatus(st)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                status === st
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2 text-xs font-bold overflow-x-auto">
        <button
          onClick={() => setActiveEditorTab('basic')}
          className={`pb-2 px-3 flex items-center gap-1.5 border-b-2 transition-all ${
            activeEditorTab === 'basic'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <List className="w-4 h-4" /> Basic Info
        </button>
        <button
          onClick={() => setActiveEditorTab('media')}
          className={`pb-2 px-3 flex items-center gap-1.5 border-b-2 transition-all ${
            activeEditorTab === 'media'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <ImageIcon className="w-4 h-4" /> Media & Images
        </button>
        <button
          onClick={() => setActiveEditorTab('amenities')}
          className={`pb-2 px-3 flex items-center gap-1.5 border-b-2 transition-all ${
            activeEditorTab === 'amenities'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Sliders className="w-4 h-4" /> Amenities
        </button>
        <button
          onClick={() => setActiveEditorTab('location')}
          className={`pb-2 px-3 flex items-center gap-1.5 border-b-2 transition-all ${
            activeEditorTab === 'location'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <MapPin className="w-4 h-4" /> Location
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-xs">
        
        {/* Main Form Fields (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              General Information
            </h3>

            <div>
              <label className="block font-bold text-stone-800 mb-1">Listing Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-800 mb-1">Property Description</label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-medium text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-stone-800 mb-1">Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 font-bold">$</span>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full pl-7 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Property Area (sq. ft.)</label>
                <input
                  type="number"
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-stone-800 mb-1">Bedrooms</label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold"
                >
                  <option value={1}>1 Bed</option>
                  <option value={2}>2 Beds</option>
                  <option value={3}>3 Beds</option>
                  <option value={4}>4 Beds</option>
                  <option value={5}>5+ Beds</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Bathrooms</label>
                <select
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold"
                >
                  <option value={1}>1 Bath</option>
                  <option value={2}>2 Baths</option>
                  <option value={3}>3 Baths</option>
                  <option value={4.5}>4.5 Baths</option>
                  <option value={5}>5+ Baths</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Parking Slots</label>
                <select
                  value={parking}
                  onChange={(e) => setParking(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold"
                >
                  <option value={0}>0 Garage</option>
                  <option value={1}>1 Garage</option>
                  <option value={2}>2 Garages</option>
                  <option value={3}>3+ Garages</option>
                </select>
              </div>
            </div>

          </div>
        </div>

        {/* Sidebar Controls & AI Flags (1 Col) */}
        <div className="space-y-6">
          
          {/* Listing Flags */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              Listing Flags
            </h3>

            <label className="flex items-center gap-3 p-2.5 bg-stone-50 rounded-2xl border border-stone-100 cursor-pointer hover:bg-stone-100 transition-colors">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
              />
              <div>
                <p className="font-bold text-stone-900">Featured Listing</p>
                <p className="text-[10px] text-stone-500">Prioritize in search results</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-2.5 bg-stone-50 rounded-2xl border border-stone-100 cursor-pointer hover:bg-stone-100 transition-colors">
              <input
                type="checkbox"
                checked={isSold}
                onChange={(e) => setIsSold(e.target.checked)}
                className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
              />
              <div>
                <p className="font-bold text-stone-900">Mark as Sold</p>
                <p className="text-[10px] text-stone-500">Remove from active catalog</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-2.5 bg-stone-50 rounded-2xl border border-stone-100 cursor-pointer hover:bg-stone-100 transition-colors">
              <input
                type="checkbox"
                checked={isOnHold}
                onChange={(e) => setIsOnHold(e.target.checked)}
                className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
              />
              <div>
                <p className="font-bold text-stone-900">On Hold</p>
                <p className="text-[10px] text-stone-500">Temporarily pause showing</p>
              </div>
            </label>
          </div>

          {/* AI Property Match Banner */}
          <div className="p-4 bg-gradient-to-br from-indigo-900 to-stone-900 text-white rounded-3xl border border-indigo-800 shadow-lg space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>AI Property Match Engine</span>
            </div>
            <p className="text-xs text-stone-200">
              This property is a <strong className="text-white font-extrabold">94% match</strong> for 12 active leads in your CRM database.
            </p>
            <button
              type="button"
              onClick={() => alert('Notification sent to 12 matching leads!')}
              className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold rounded-xl shadow-xs transition-colors"
            >
              Notify Matching Leads
            </button>
          </div>

          {/* Preview Thumbnail */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-2">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Preview Card</h3>
            <div className="aspect-video rounded-2xl overflow-hidden relative group">
              <img
                src={
                  property?.image ||
                  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
                }
                alt="Property preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Form CTA Actions */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="w-1/2 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl transition-colors"
            >
              Discard
            </button>

            <button
              type="submit"
              className="w-1/2 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>

        </div>

      </form>

    </div>
  );
};
