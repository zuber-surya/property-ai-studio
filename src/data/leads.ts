import { Lead, CRMTask } from '../types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'David & Ellen Miller',
    email: 'david.m@techvc.com',
    phone: '(650) 890-1123',
    company: 'Sequoia Growth Partner',
    role: 'General Partner',
    status: 'Showing',
    budgetDisplay: '$2.0M - $3.0M',
    preferredType: 'Residential',
    preferredLocation: 'Palo Alto / Mountain View',
    matchScore: 96,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    createdAt: '2 hours ago',
    notes: 'Looking for a smart tech home with organic garden for kids. Pre-approved loan with Chase Premier.'
  },
  {
    id: 'lead-2',
    name: 'Ananya & Rahul Rao',
    email: 'rahul.r@google.com',
    phone: '+1 (408) 551-9920',
    company: 'Google AI Research',
    role: 'Staff AI Engineer',
    status: 'Qualified',
    budgetDisplay: '$800k - $1.2M',
    preferredType: 'Residential',
    preferredLocation: 'Austin / Silicon Hills',
    matchScore: 92,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    createdAt: 'Yesterday',
    notes: 'Relocating from Bay Area. Desires 3BHK with fiber internet and solar energy setup.'
  },
  {
    id: 'lead-3',
    name: 'Marcus Vance',
    email: 'marcus@vanceholdings.com',
    phone: '(305) 441-2090',
    company: 'Vance Capital',
    role: 'Managing Director',
    status: 'Offer',
    budgetDisplay: '$1.5M - $2.5M',
    preferredType: 'Residential',
    preferredLocation: 'Miami / Biscayne',
    matchScore: 98,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    createdAt: '3 days ago',
    notes: 'Submitted initial offer on Biscayne Penthouse. Awaiting seller disclosure response.'
  },
  {
    id: 'lead-4',
    name: 'Sophia Sterling',
    email: 'sophia@sterlingdesign.io',
    phone: '(212) 991-8840',
    company: 'Sterling Studio',
    role: 'Founder',
    status: 'New',
    budgetDisplay: '$3.0M - $5.0M',
    preferredType: 'Residential',
    preferredLocation: 'New York / Chelsea',
    matchScore: 88,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    createdAt: '4 hours ago',
    notes: 'Interested in Manhattan Glass Lofts with outdoor terrace access.'
  }
];

export const INITIAL_TASKS: CRMTask[] = [
  {
    id: 'task-1',
    title: 'Schedule In-Person Walkthrough for Biscayne Penthouse',
    clientName: 'David & Ellen Miller',
    propertyTitle: 'Modern Waterfront Penthouse & Sky Garden',
    dueDate: 'Today, 3:00 PM',
    priority: 'High',
    completed: false,
    type: 'Showing'
  },
  {
    id: 'task-2',
    title: 'Send AI Financial Loan Comparison Breakdown',
    clientName: 'Ananya & Rahul Rao',
    propertyTitle: 'The Cyber-Hub Eco Townhome (3BHK)',
    dueDate: 'Today, 5:30 PM',
    priority: 'High',
    completed: false,
    type: 'Email'
  },
  {
    id: 'task-3',
    title: 'Review Escrow Terms and Purchase Agreement',
    clientName: 'Marcus Vance',
    propertyTitle: 'Modern Waterfront Penthouse',
    dueDate: 'Tomorrow, 10:00 AM',
    priority: 'Medium',
    completed: true,
    type: 'FollowUp'
  },
  {
    id: 'task-4',
    title: 'Follow up on Chelsea Glass Loft HOA disclosures',
    clientName: 'Sophia Sterling',
    propertyTitle: 'Manhattan Skyline Glass Loft',
    dueDate: 'Oct 28, 2026',
    priority: 'Low',
    completed: false,
    type: 'Call'
  }
];
