export type PropertyType = 'Residential' | 'Commercial' | 'Industrial' | 'Land';
export type PropertyStatus = 'Published' | 'Pending Approval' | 'Draft' | 'Rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  avatar: string;
  title?: string;
  company?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface AIConfig {
  welcomeMessage: string;
  autoEscalationThreshold: number;
  escalateOnExplicitRequest: boolean;
  faqs: FAQItem[];
}


export interface Agent {
  id: string;
  name: string;
  title: string;
  rating: number;
  reviewsCount: number;
  phone: string;
  email: string;
  avatar: string;
}

export interface Landmark {
  name: string;
  distance: string;
}

export interface NearbyLandmarks {
  schools: Landmark[];
  parks: Landmark[];
  transit: Landmark[];
}

export interface Property {
  id: string;
  title: string;
  price: number;
  priceDisplay: string;
  estimatedMonthly: number;
  address: string;
  city: string;
  state: string;
  locationTag: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  sqftDisplay: string;
  image: string;
  images: string[];
  matchScore: number;
  featured?: boolean;
  propertyType: PropertyType;
  amenities: string[];
  description: string;
  floorPlanAvailable: boolean;
  agent: Agent;
  lat?: number;
  lng?: number;
  nearbyLandmarks: NearbyLandmarks;
}

export interface FilterState {
  propertyTypes: PropertyType[];
  priceMin: number | null;
  priceMax: number | null;
  bedrooms: number | null; // 1+, 2+, 3+, 4+
  location: string;
  amenities: string[];
  searchQuery: string;
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'ai-match' | 'newest';
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  role?: string;
  status: 'New' | 'Qualified' | 'Showing' | 'Offer' | 'Closed';
  budgetDisplay: string;
  preferredType: string;
  preferredLocation: string;
  matchScore: number;
  avatar: string;
  createdAt: string;
  notes?: string;
}

export interface CRMTask {
  id: string;
  title: string;
  clientName: string;
  propertyTitle?: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  type: 'Call' | 'Showing' | 'Email' | 'FollowUp';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  recommendedProperties?: Property[];
}

export interface AILoanAnalysis {
  monthlyEMI: number;
  principalMonthly: number;
  interestMonthly: number;
  affordabilityRating: 'Comfortable' | 'Stretch' | 'High Risk';
  summary: string;
  keyInsights: string[];
  recommendations: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'lead' | 'property' | 'tour' | 'price' | 'ai' | 'system';
  priority?: 'high' | 'medium' | 'low';
  targetTab?: string;
  propertyId?: string;
}

