import React, { useState, useRef } from 'react';
import { Property, PropertyStatus, PropertyType } from '../types';
import {
  ArrowLeft,
  Sparkles,
  Save,
  CheckCircle2,
  Image as ImageIcon,
  MapPin,
  List,
  Sliders,
  Plus,
  Trash2,
  Upload,
  Link as LinkIcon,
  Video,
  Eye,
  Check,
  Building2
} from 'lucide-react';

interface AdminPropertyEditorProps {
  property: Property | null;
  onBack: () => void;
  onSaveProperty: (property: Partial<Property>) => void;
}

const COMMON_AMENITIES = [
  'Infinity Pool',
  'Private Gym',
  'Wine Cellar',
  'Smart Home Automation',
  'Ocean View',
  'Private Elevator',
  'Helipad',
  'Sauna & Spa',
  'Rooftop Terrace',
  'EV Charging Station',
  '24/7 Concierge',
  'Gated Security',
  'Tennis Court',
  'Private Dock',
  'Solar Power'
];

export const AdminPropertyEditor: React.FC<AdminPropertyEditorProps> = ({
  property,
  onBack,
  onSaveProperty,
}) => {
  // Basic Info State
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
  const [propertyType, setPropertyType] = useState<PropertyType>(
    property?.propertyType || 'Residential'
  );
  const [floorPlanAvailable, setFloorPlanAvailable] = useState(
    property?.floorPlanAvailable ?? true
  );

  // Status & Listing Flags
  const [status, setStatus] = useState<PropertyStatus>('Published');
  const [isFeatured, setIsFeatured] = useState(property?.featured ?? true);
  const [isSold, setIsSold] = useState(false);
  const [isOnHold, setIsOnHold] = useState(false);

  // Active Tab
  const [activeEditorTab, setActiveEditorTab] = useState<
    'basic' | 'media' | 'amenities' | 'location'
  >('basic');

  // Media & Images State
  const [coverImage, setCoverImage] = useState(
    property?.image ||
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
  );
  const [galleryImages, setGalleryImages] = useState<string[]>(
    property?.images && property.images.length > 0
      ? property.images
      : [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        ]
  );
  const [newImageUrl, setNewImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('https://www.youtube.com/watch?v=sample');
  const [virtualTourUrl, setVirtualTourUrl] = useState('https://my.matterport.com/show/?m=sample');

  // Amenities State
  const [amenities, setAmenities] = useState<string[]>(
    property?.amenities && property.amenities.length > 0
      ? property.amenities
      : ['Infinity Pool', 'Private Gym', 'Wine Cellar', 'Smart Home Automation', 'Ocean View', 'Private Elevator']
  );
  const [customAmenityInput, setCustomAmenityInput] = useState('');

  // Location State
  const [address, setAddress] = useState(property?.address || '1000 Brickell Plaza #5401');
  const [city, setCity] = useState(property?.city || 'Miami');
  const [state, setState] = useState(property?.state || 'FL');
  const [locationTag, setLocationTag] = useState(property?.locationTag || 'Brickell, Miami');
  const [lat, setLat] = useState<number>(property?.lat || 25.7617);
  const [lng, setLng] = useState<number>(property?.lng || -80.1918);

  const [showToast, setShowToast] = useState(false);

  // Amenity Handlers
  const toggleAmenity = (item: string) => {
    if (amenities.includes(item)) {
      setAmenities(amenities.filter((a) => a !== item));
    } else {
      setAmenities([...amenities, item]);
    }
  };

  const handleAddCustomAmenity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAmenityInput.trim()) return;
    if (!amenities.includes(customAmenityInput.trim())) {
      setAmenities([...amenities, customAmenityInput.trim()]);
    }
    setCustomAmenityInput('');
  };

  // Media Handlers & Drag-and-Drop
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | File[]) => {
    const imageFiles = Array.from(files).filter((file) => file.type.startsWith('image/'));
    if (imageFiles.length === 0) return;

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        if (dataUrl) {
          setGalleryImages((prev) => [...prev, dataUrl]);
          setCoverImage((prev) =>
            !prev || prev.includes('unsplash.com') ? dataUrl : prev
          );
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleAddGalleryImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl.trim()) return;
    setGalleryImages([...galleryImages, newImageUrl.trim()]);
    setNewImageUrl('');
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages(galleryImages.filter((_, i) => i !== index));
  };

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
      propertyType,
      floorPlanAvailable,
      image: coverImage,
      images: galleryImages,
      amenities,
      address,
      city,
      state,
      locationTag,
      lat,
      lng,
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
          type="button"
          onClick={() => setActiveEditorTab('basic')}
          className={`pb-2 px-4 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeEditorTab === 'basic'
              ? 'border-blue-600 text-blue-600 font-extrabold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <List className="w-4 h-4" /> Basic Info
        </button>

        <button
          type="button"
          onClick={() => setActiveEditorTab('media')}
          className={`pb-2 px-4 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeEditorTab === 'media'
              ? 'border-blue-600 text-blue-600 font-extrabold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <ImageIcon className="w-4 h-4" /> Media & Images
          <span className="ml-1 px-1.5 py-0.5 bg-stone-100 text-stone-600 rounded-full text-[10px]">
            {galleryImages.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveEditorTab('amenities')}
          className={`pb-2 px-4 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeEditorTab === 'amenities'
              ? 'border-blue-600 text-blue-600 font-extrabold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Sliders className="w-4 h-4" /> Amenities
          <span className="ml-1 px-1.5 py-0.5 bg-stone-100 text-stone-600 rounded-full text-[10px]">
            {amenities.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveEditorTab('location')}
          className={`pb-2 px-4 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeEditorTab === 'location'
              ? 'border-blue-600 text-blue-600 font-extrabold'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <MapPin className="w-4 h-4" /> Location
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-xs">
        
        {/* Main Form Content Area (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* TAB 1: BASIC INFO */}
          {activeEditorTab === 'basic' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                  General Information
                </h3>
                <span className="text-stone-400 text-[11px] font-semibold">Step 1 of 4</span>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Listing Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="e.g. Lumina Sky Waterfront Penthouse"
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Property Description</label>
                <textarea
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter high-converting property overview..."
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium text-xs"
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
                      className="w-full pl-7 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">Property Area (sq. ft.)</label>
                  <input
                    type="number"
                    value={sqft}
                    onChange={(e) => setSqft(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Bedrooms</label>
                  <select
                    value={bedrooms}
                    onChange={(e) => setBedrooms(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold text-xs"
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
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold text-xs"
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
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold text-xs"
                  >
                    <option value={0}>0 Garage</option>
                    <option value={1}>1 Garage</option>
                    <option value={2}>2 Garages</option>
                    <option value={3}>3+ Garages</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-100">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Property Type</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none font-bold text-xs"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Land">Land</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 pt-6">
                  <input
                    type="checkbox"
                    id="floorPlanCheck"
                    checked={floorPlanAvailable}
                    onChange={(e) => setFloorPlanAvailable(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <label htmlFor="floorPlanCheck" className="font-bold text-stone-800 cursor-pointer">
                    Architectural Floor Plan Available
                  </label>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('media')}
                  className="px-5 py-2.5 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-colors"
                >
                  Next: Media & Images →
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: MEDIA & IMAGES */}
          {activeEditorTab === 'media' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                  Media & Gallery Images
                </h3>
                <span className="text-stone-400 text-[11px] font-semibold">Step 2 of 4</span>
              </div>

              {/* Drag and Drop Upload Zone */}
              <div className="space-y-2">
                <label className="block font-bold text-stone-800">
                  Upload Property Images (Drag & Drop or Select Files)
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => e.target.files && handleFiles(e.target.files)}
                  multiple
                  accept="image/*"
                  className="hidden"
                />
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
                    isDragging
                      ? 'border-blue-600 bg-blue-50/80 scale-[1.01] shadow-lg'
                      : 'border-stone-300 bg-stone-50/60 hover:bg-stone-50 hover:border-stone-400'
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs border border-blue-100">
                    <Upload className="w-7 h-7 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-stone-900 text-sm">
                      {isDragging ? 'Drop images here now...' : 'Drag & drop high-res property photos here'}
                    </p>
                    <p className="text-stone-500 text-xs font-medium">
                      or <span className="text-blue-600 underline font-bold">browse local files</span> from your device
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-stone-400 font-semibold bg-white px-3 py-1 rounded-full border border-stone-200">
                    <span>Supports JPG, PNG, WEBP, GIF, SVG</span>
                    <span>•</span>
                    <span>Multi-file supported</span>
                  </div>
                </div>
              </div>

              {/* Cover Image Input */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="block font-bold text-stone-800">Primary Cover Image URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-grow px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-medium"
                  />
                </div>
                <div className="aspect-video w-full rounded-2xl overflow-hidden border border-stone-200 relative bg-stone-100 mt-2">
                  <img
                    src={coverImage}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <span className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    Primary Listing Cover
                  </span>
                </div>
              </div>

              {/* Gallery Images List */}
              <div className="space-y-3 pt-4 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-stone-800">Property Image Gallery ({galleryImages.length})</label>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload More Photos
                  </button>
                </div>

                {/* Add Image URL */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Or paste additional image URL..."
                    className="flex-grow px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-medium"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryImage}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Add Link
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {galleryImages.map((img, idx) => {
                    const isCurrentCover = coverImage === img;
                    return (
                      <div
                        key={idx}
                        className={`group relative aspect-4/3 rounded-2xl overflow-hidden border transition-all ${
                          isCurrentCover ? 'border-blue-600 ring-2 ring-blue-500/30' : 'border-stone-200 bg-stone-100'
                        }`}
                      >
                        <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                        
                        {isCurrentCover && (
                          <span className="absolute top-2 left-2 bg-blue-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                            Cover Photo
                          </span>
                        )}

                        <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                          {!isCurrentCover && (
                            <button
                              type="button"
                              onClick={() => setCoverImage(img)}
                              className="px-2.5 py-1 bg-white text-stone-900 text-[10px] font-bold rounded-lg shadow-xs hover:bg-stone-100 transition-colors"
                              title="Set as primary cover photo"
                            >
                              Make Cover
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryImage(idx)}
                            className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-lg transition-colors"
                            title="Remove photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Video & Virtual Tour Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-100">
                <div>
                  <label className="block font-bold text-stone-800 mb-1 flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-indigo-600" />
                    Video Walkthrough Link
                  </label>
                  <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="YouTube or Vimeo URL"
                    className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1 flex items-center gap-1.5">
                    <LinkIcon className="w-4 h-4 text-purple-600" />
                    3D Virtual Tour / Matterport Link
                  </label>
                  <input
                    type="text"
                    value={virtualTourUrl}
                    onChange={(e) => setVirtualTourUrl(e.target.value)}
                    placeholder="Matterport URL"
                    className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('basic')}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl"
                >
                  ← Back: Basic Info
                </button>
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('amenities')}
                  className="px-5 py-2.5 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-colors"
                >
                  Next: Amenities →
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: AMENITIES */}
          {activeEditorTab === 'amenities' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                  Property Features & Amenities
                </h3>
                <span className="text-stone-400 text-[11px] font-semibold">Step 3 of 4</span>
              </div>

              {/* Selected Amenities Pill Tags */}
              <div>
                <label className="block font-bold text-stone-800 mb-2">
                  Selected Amenities ({amenities.length})
                </label>
                <div className="flex flex-wrap gap-2 p-4 bg-stone-50 rounded-2xl border border-stone-200 min-h-[60px]">
                  {amenities.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 text-white text-xs font-bold rounded-xl shadow-xs"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() => toggleAmenity(item)}
                        className="text-stone-400 hover:text-red-400 font-black ml-1"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  {amenities.length === 0 && (
                    <p className="text-stone-400 text-xs italic">No amenities selected yet. Click below to add.</p>
                  )}
                </div>
              </div>

              {/* Popular Amenities Quick Selection */}
              <div className="space-y-2">
                <label className="block font-bold text-stone-800">Toggle Popular Luxury Amenities</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {COMMON_AMENITIES.map((item) => {
                    const isSelected = amenities.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAmenity(item)}
                        className={`p-3 rounded-2xl text-left text-xs font-bold flex items-center justify-between transition-all border ${
                          isSelected
                            ? 'bg-blue-50 border-blue-300 text-blue-900 shadow-xs'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <span className="truncate">{item}</span>
                        {isSelected ? (
                          <Check className="w-4 h-4 text-blue-600 shrink-0" />
                        ) : (
                          <Plus className="w-4 h-4 text-stone-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Amenity Input */}
              <div className="pt-4 border-t border-stone-100 space-y-2">
                <label className="block font-bold text-stone-800">Add Custom Amenity</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customAmenityInput}
                    onChange={(e) => setCustomAmenityInput(e.target.value)}
                    placeholder="e.g. Heated Infinity Plunge Pool"
                    className="flex-grow px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-medium"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomAmenity}
                    className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('media')}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl"
                >
                  ← Back: Media
                </button>
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('location')}
                  className="px-5 py-2.5 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-colors"
                >
                  Next: Location →
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: LOCATION */}
          {activeEditorTab === 'location' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                  Location & Map Details
                </h3>
                <span className="text-stone-400 text-[11px] font-semibold">Step 4 of 4</span>
              </div>

              <div className="space-y-4 text-xs font-medium">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Street Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="1000 Brickell Plaza #5401"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Miami"
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-800 mb-1">State</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="FL"
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-800 mb-1">
                    Location Search Tag / Region
                  </label>
                  <input
                    type="text"
                    value={locationTag}
                    onChange={(e) => setLocationTag(e.target.value)}
                    placeholder="e.g. Brickell, Miami"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-stone-100">
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">Latitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={lat}
                      onChange={(e) => setLat(Number(e.target.value))}
                      className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-800 mb-1">Longitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={lng}
                      onChange={(e) => setLng(Number(e.target.value))}
                      className="w-full px-3.5 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold"
                    />
                  </div>
                </div>

                {/* Map Preview Card */}
                <div className="bg-slate-900 rounded-2xl p-4 text-white space-y-2 border border-slate-800 shadow-md">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold flex items-center gap-1.5 text-amber-400">
                      <MapPin className="w-4 h-4" /> Interactive Map Preview
                    </span>
                    <span className="text-[10px] text-slate-400">Coordinates Verified</span>
                  </div>
                  <div className="h-32 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center relative overflow-hidden">
                    <div className="text-center space-y-1">
                      <Building2 className="w-8 h-8 text-blue-400 mx-auto animate-bounce" />
                      <p className="font-bold text-xs">{address}, {city}, {state}</p>
                      <p className="text-[10px] text-slate-400">({lat.toFixed(4)}, {lng.toFixed(4)})</p>
                    </div>
                  </div>
                </div>

              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveEditorTab('amenities')}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl"
                >
                  ← Back: Amenities
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md transition-colors"
                >
                  Save & Publish Listing
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Sidebar Controls & AI Flags (1 Col) */}
        <div className="space-y-6">
          
          {/* Listing Flags */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              Listing Status & Flags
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
              className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Notify Matching Leads
            </button>
          </div>

          {/* Preview Thumbnail */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-xs space-y-2">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Preview Card</h3>
            <div className="aspect-video rounded-2xl overflow-hidden relative group">
              <img
                src={coverImage}
                alt="Property preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-stone-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                ${price.toLocaleString()}
              </div>
            </div>
            <p className="font-bold text-xs text-stone-900 truncate mt-1">{title}</p>
            <p className="text-[11px] text-stone-500">{locationTag}</p>
          </div>

          {/* Form CTA Actions */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="w-1/2 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl transition-colors cursor-pointer"
            >
              Discard
            </button>

            <button
              type="submit"
              className="w-1/2 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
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
