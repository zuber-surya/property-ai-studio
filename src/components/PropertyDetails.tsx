import React, { useState } from 'react';
import { Property } from '../types';
import { PropertyDetailsSkeleton } from './SkeletonLoader';
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Heart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Calendar,
  FileText,
  Calculator,
  Share2,
  CheckCircle2,
  GraduationCap,
  Trees,
  Bus,
  ArrowRight
} from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onScheduleVisit: (property: Property) => void;
  onOpenLoanAnalysis: (property: Property, downPayment: number, interestRate: number, tenureYears: number) => void;
  similarProperties: Property[];
  onSelectProperty: (property: Property) => void;
  isLoading?: boolean;
}

export const PropertyDetails: React.FC<PropertyDetailsProps> = ({
  property,
  onBack,
  isFavorite,
  onToggleFavorite,
  onScheduleVisit,
  onOpenLoanAnalysis,
  similarProperties,
  onSelectProperty,
  isLoading = false,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);

  if (isLoading) {
    return <PropertyDetailsSkeleton />;
  }


  // EMI Calculator State
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [tenureYears, setTenureYears] = useState(30);

  // Calculate live EMI
  const loanAmount = property.price * (1 - downPaymentPct / 100);
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = tenureYears * 12;
  const monthlyEMI =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : loanAmount / totalMonths;

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Back Button & Top Toolbar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-900 bg-white border border-stone-200 px-3.5 py-2 rounded-xl shadow-xs transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Properties</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: property.title, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Property link copied to clipboard!');
              }
            }}
            className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-white border border-stone-200 px-3 py-2 rounded-xl hover:bg-stone-50"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>

          <button
            onClick={() => onToggleFavorite(property.id)}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all ${
              isFavorite
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            <span>{isFavorite ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Main Image Gallery Section */}
      <div className="bg-stone-900 rounded-3xl overflow-hidden shadow-2xl relative border border-stone-800">
        
        {/* Active Large Image Display */}
        <div className="relative aspect-16/9 sm:aspect-21/9 bg-stone-950 flex items-center justify-center">
          <img
            src={property.images[activeImageIndex]}
            alt={`${property.title} - Photo ${activeImageIndex + 1}`}
            className="w-full h-full object-cover transition-all duration-300"
          />

          {/* Photo Counter Pill */}
          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
            📷 {activeImageIndex + 1} / {property.images.length} Photos
          </div>

          {/* Prev/Next Arrow Controls */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Top AI Match Badge */}
          <div className="absolute top-4 left-4 bg-emerald-500 text-stone-950 text-xs font-black px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{property.matchScore}% AI Match Score</span>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="p-3 bg-stone-950 flex items-center gap-3 overflow-x-auto border-t border-stone-800">
          {property.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                activeImageIndex === idx ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="thumb" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

      </div>

      {/* Main Grid: Left Details vs. Right Agent & Action Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Header Title & Pricing */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md mb-2">
                  {property.propertyType} • {property.city}, {property.state}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                  {property.title}
                </h1>
                <p className="flex items-center gap-1 text-xs text-stone-500 font-medium mt-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  <span>{property.address}</span>
                </p>
              </div>

              <div className="text-right">
                <div className="text-3xl font-black text-stone-900 tracking-tight">
                  {property.priceDisplay}
                </div>
                <div className="text-xs text-stone-500 font-medium mt-0.5">
                  Est. Loan: ${Math.round(monthlyEMI).toLocaleString()}/month
                </div>
              </div>
            </div>

            {/* Key Property Specs */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-100 text-center">
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                <Bed className="w-5 h-5 text-stone-700 mx-auto mb-1" />
                <span className="text-xs text-stone-500 font-medium block">Bedrooms</span>
                <span className="text-sm font-bold text-stone-900">{property.bedrooms}</span>
              </div>

              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                <Bath className="w-5 h-5 text-stone-700 mx-auto mb-1" />
                <span className="text-xs text-stone-500 font-medium block">Bathrooms</span>
                <span className="text-sm font-bold text-stone-900">{property.bathrooms}</span>
              </div>

              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                <Square className="w-5 h-5 text-stone-700 mx-auto mb-1" />
                <span className="text-xs text-stone-500 font-medium block">Living Area</span>
                <span className="text-sm font-bold text-stone-900">{property.sqftDisplay}</span>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              About This Residence
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
              {showFullDescription ? property.description : `${property.description.slice(0, 180)}...`}
            </p>
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-xs font-bold text-stone-900 hover:underline"
            >
              {showFullDescription ? 'Show less' : 'Read full description'}
            </button>
          </div>

          {/* Amenities & Features */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              Key Features & Amenities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {property.amenities.map((amenity, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2.5 bg-stone-50 rounded-xl border border-stone-100 text-xs font-semibold text-stone-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Affordability & EMI Calculator */}
          <div className="bg-gradient-to-br from-stone-900 to-indigo-950 text-white rounded-3xl p-6 border border-indigo-500/30 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white tracking-tight">
                  Mortgage & EMI Affordability Calculator
                </h3>
              </div>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-semibold px-2.5 py-0.5 rounded-full border border-indigo-400/20">
                AI Financial Insight
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Down Payment Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-stone-300">Down Payment</span>
                  <span className="text-indigo-300">{downPaymentPct}% (${Math.round(property.price * downPaymentPct / 100).toLocaleString()})</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              {/* Interest Rate Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-stone-300">Interest Rate</span>
                  <span className="text-indigo-300">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min="3.5"
                  max="10.0"
                  step="0.25"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              {/* Loan Tenure Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-stone-300">Loan Tenure</span>
                  <span className="text-indigo-300">{tenureYears} Years</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="30"
                  step="5"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

            </div>

            {/* Calculated Results Box */}
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-stone-300 font-medium block">Estimated Monthly Payment</span>
                <span className="text-2xl font-black text-emerald-400">
                  ${Math.round(monthlyEMI).toLocaleString()} / month
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  Principal & Interest on loan of ${Math.round(loanAmount).toLocaleString()}
                </span>
              </div>

              <button
                onClick={() => onOpenLoanAnalysis(property, Math.round(property.price * downPaymentPct / 100), interestRate, tenureYears)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:opacity-95 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get AI Affordability Breakdown</span>
              </button>
            </div>
          </div>

          {/* Nearby Landmarks */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              Neighborhood & Connectivity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Schools */}
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                <div className="flex items-center gap-2 font-bold text-xs text-stone-900 mb-2">
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  <span>Schools</span>
                </div>
                {property.nearbyLandmarks.schools.map((item, i) => (
                  <div key={i} className="text-xs text-stone-600">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[10px] text-stone-400">{item.distance}</p>
                  </div>
                ))}
              </div>

              {/* Parks */}
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                <div className="flex items-center gap-2 font-bold text-xs text-stone-900 mb-2">
                  <Trees className="w-4 h-4 text-emerald-600" />
                  <span>Parks & Nature</span>
                </div>
                {property.nearbyLandmarks.parks.map((item, i) => (
                  <div key={i} className="text-xs text-stone-600">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[10px] text-stone-400">{item.distance}</p>
                  </div>
                ))}
              </div>

              {/* Transit */}
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-100">
                <div className="flex items-center gap-2 font-bold text-xs text-stone-900 mb-2">
                  <Bus className="w-4 h-4 text-rose-600" />
                  <span>Transit & Highway</span>
                </div>
                {property.nearbyLandmarks.transit.map((item, i) => (
                  <div key={i} className="text-xs text-stone-600">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[10px] text-stone-400">{item.distance}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Agent Card & Similar Properties */}
        <div className="space-y-6">
          
          {/* Agent Card Box */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md sticky top-24 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={property.agent.avatar}
                alt={property.agent.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-stone-200 shadow-xs"
              />
              <div>
                <h4 className="text-base font-bold text-stone-900">{property.agent.name}</h4>
                <p className="text-xs text-stone-500">{property.agent.title}</p>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-0.5">
                  <span>★ {property.agent.rating}</span>
                  <span className="text-stone-400 font-normal">({property.agent.reviewsCount} reviews)</span>
                </div>
              </div>
            </div>

            {/* Quick Agent Actions */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <button
                onClick={() => onScheduleVisit(property)}
                className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Private Tour</span>
              </button>

              <a
                href={`tel:${property.agent.phone}`}
                className="w-full flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs py-2.5 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {property.agent.phone}</span>
              </a>

              <a
                href={`mailto:${property.agent.email}`}
                className="w-full flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs py-2.5 rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email Agent</span>
              </a>
            </div>

            {/* Request Floorplan button */}
            {property.floorPlanAvailable && (
              <button
                onClick={() => alert(`Floor plan request sent to ${property.agent.name}! You will receive an email shortly.`)}
                className="w-full text-center text-xs font-semibold text-indigo-600 hover:underline flex items-center justify-center gap-1 pt-1"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request Detailed Floor Plan PDF</span>
              </button>
            )}
          </div>

          {/* Similar Properties Widget */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
              Similar Properties
            </h3>

            <div className="space-y-3">
              {similarProperties.slice(0, 3).map((simProp) => (
                <div
                  key={simProp.id}
                  onClick={() => onSelectProperty(simProp)}
                  className="flex items-center gap-3 p-2 rounded-xl border border-stone-100 hover:border-stone-300 hover:bg-stone-50 cursor-pointer transition-all group"
                >
                  <img
                    src={simProp.image}
                    alt={simProp.title}
                    className="w-16 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="overflow-hidden flex-grow">
                    <h5 className="text-xs font-bold text-stone-900 truncate group-hover:text-indigo-600">
                      {simProp.title}
                    </h5>
                    <p className="text-xs font-extrabold text-stone-700 mt-0.5">
                      {simProp.priceDisplay}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-stone-900 shrink-0" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
