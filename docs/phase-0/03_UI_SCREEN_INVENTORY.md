# Property AI Studio - UI Screen Inventory

## Overview
This document catalogs all user interface screens, pages, and dialogs identified from the existing codebase. Each screen is documented with its purpose, user role accessibility, key components, and associated workflows.

## Screen Categories

### 1. Authentication & Access
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Login Page | LoginPage.tsx | All | Email/password form, forgot password link, social login options (placeholder) | User authentication, account access |
| Logout Functionality | Header component | All | Logout button in user menu | Session termination |
| Access Denied | Implemented via routing | All | Redirect to login or error page | Unauthorized access prevention |

### 2. Dashboard Views
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Admin Dashboard | AdminDashboard.tsx | Admin, Super Admin | KPI cards, pipeline charts, recent activities, quick actions | Executive overview, performance monitoring |
| Customer Dashboard | CustomerDashboardView.tsx | Customer, Buyer, Seller | Saved properties, search history, AI chat access, notifications | Personal workspace, property tracking |
| Analytics View | AnalyticsView.tsx | Admin, Super Admin | Charts, graphs, trend analysis, export options | Data-driven decision making, reporting |

### 3. Property Management
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Property Search/Catalog | HeroSearch.tsx, PropertyGrid.tsx, PropertyFilters.tsx | All | Search bar, filter sidebar, property cards, pagination, sorting | Property discovery, market research |
| Property Details | PropertyDetails.tsx | All | Property gallery, details tab, amenities, location map, agent info, AI chat, schedule tour | Property evaluation, inquiry initiation |
| Property Editor (Create/Edit) | AdminPropertyEditor.tsx | Admin, Agent | Multi-step wizard: basic info, media, amenities, location, description | Property listing creation/updates |
| Property Listings Table | AdminPropertiesView.tsx | Admin, Agent | Searchable/filterable table, bulk actions, status indicators | Property inventory management |

### 4. Lead & Client Management
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Lead Pipeline/CRM | ClientsView.tsx | Admin, Agent | Lead cards, status filters, activity timeline, communication history | Lead nurturing, conversion tracking |
| Lead Detail View | AdminLeadDetailView.tsx | Admin, Agent | Complete lead profile, interaction history, documents, tasks, notes | Detailed lead management |
| Add Lead Modal | AddLeadModal.tsx | Admin, Agent | Contact info, company, budget, preferences, source tracking | Lead capture from various sources |
| Lead Status Updates | Inline in ClientsView | Admin, Agent | Status dropdown, notes, automated triggers | Lead progression through pipeline |

### 5. Agent & User Management
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Agents Directory | AdminAgentsView.tsx | Admin | Agent profiles, performance metrics, contact info, availability | Agent directory, performance tracking |
| Users Management | AdminUsersView.xaml | Admin, Super Admin | User list, role management, status toggles, audit logs | User administration, access control |
| User Profile Settings | (Implied from User model) | All | Profile info, preferences, notification settings, avatar | Personal account management |

### 6. AI-Powered Features
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| AI Chatbot | AIChatbot.tsx | All | Floating chat interface, message history, property recommendations, quick actions | Instant assistance, property inquiries |
| AI Loan Analysis | AILoanAnalysisModal.tsx | All | Loan calculator, affordability analysis, payment breakdown, recommendations | Financial planning, mortgage pre-qualification |
| AI Search | Integrated in HeroSearch | All | Natural language input, intent extraction, filter suggestions, matched results | Conversational property search |
| AI Configuration | AdminAIConfigView.tsx | Admin, Super Admin | AI model settings, prompt tuning, temperature controls, FAQ management | AI behavior customization |

### 7. Appointment & Tour Management
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Schedule Visit Modal | ScheduleVisitModal.tsx | All | Date/time picker, agent selection, property confirmation, contact info | Property tour scheduling |
| Visit Calendar | (Implied from Tasks_view) | Agent, Admin | Calendar view, scheduled tours, rescheduling/cancellation | Tour coordination, agent scheduling |
| Visit Confirmation/R reminders | (Part of notification system) | All | Email/SMS reminders, calendar invites, follow-up requests | Appointment management |

### 8. Notification System
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Notifications Dropdown | NotificationsDropdown.tsx | All | Bell icon, notification list, mark as read, settings | Real-time alerts, activity monitoring |
| Notification Rules | AdminNotificationRulesView.tsx | Admin, Super Admin | Rule builder, triggers, conditions, actions, activation toggles | Automated alert configuration |
| Notification History | (Part of dropdown/view) | All | Timestamped list, filtering, export options | Audit trail, historical review |

### 9. Content & CMS Management
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| CMS Editor | AdminCMSView.tsx | Admin, Super Admin | WYSIWYG editor, content blocks, publishing schedule, preview | Website content management, blog/posts |
| Featured Properties/Categories | (Part of CMS/Admin dashboard) | Admin | Selection tools, scheduling, A/B testing options | Marketing content control |

### 10. Reporting & Analytics
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Reports View | AdminReportsView.tsx | Admin, Super Admin | Report builder, scheduled reports, export formats, drill-down capabilities | Business intelligence, performance tracking |
| Custom Dashboards | (Extensible from analytics) | Admin, Super Admin | Widget layout, metric selection, time range filtering | Personalized analytics views |

### 11. Task & Activity Management
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Tasks View | TasksView.xaml | Admin, Agent | Task list, priority filtering, due dates, assignment, completion tracking | Activity management, follow-up tracking |
| Task Creation/Edit | (Inline/modal in TasksView) | Admin, Agent | Title, description, assignee, due date, priority, type, related entities | Task management workflow |
| Activity Timeline | (Part of detail views) | All | Chronological feed of interactions, emails, calls, meetings | Relationship history tracking |

### 12. Marketing & Campaigns
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| Campaign Management | (Future extension) | Admin, Marketing | Campaign builder, audience targeting, scheduling, performance tracking | Marketing automation |
| Email Templates | (Future extension) | Admin, Marketing | Template editor, personalization tokens, A/B testing | Communication standardization |
| Lead Scoring Rules | (Part of AI config) | Admin, Super Admin | Scoring criteria, weight adjustments, threshold settings | Automated lead qualification |

### 13. Settings & Configuration
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| System Settings | (Future extension) | Admin, Super Admin | General settings, email configuration, payment gateway, integrations | Platform configuration |
| Branding/Themes | (Future extension) | Admin, Super Admin | Logo upload, color schemes, font selection, custom CSS | Brand customization |
| API/Webhooks | (Future extension) | Admin, Super Admin | Endpoint management, event subscriptions, delivery logs | Integration configuration |
| Data Import/Export | (Future extension) | Admin, Super Admin | File upload, field mapping, validation, scheduling | Data migration, backup/restore |

### 14. Error & Utility Screens
| Screen/Purpose | Path/Component | User Roles | Key Elements | Associated Workflows |
|----------------|----------------|------------|--------------|----------------------|
| 404 Not Found | (Router-based) | All | Friendly error, search suggestions, navigation links | Broken link handling |
| 500 Server Error | (Global error boundary) | All | Error ID, support contact, retry option | System error recovery |
| Maintenance Mode | (Future extension) | All | Estimated downtime, contact info, progress indicator | Scheduled maintenance |
| Empty States | Various (EmptySearchState.tsx, etc.) | All | Illustrations, guidance, primary action callouts | First-time use, no-results scenarios |

## Component Library Reference
Reusable UI components that appear across multiple screens:

### Layout Components
- Header.tsx: Global navigation, user menu, notifications, search
- Footer.tsx: Copyright, links, social media, legal
- Layout.tsx: Page structure containers
- Navigation.tsx: Sidebar menus (admin), breadcrumbs

### UI Primitives (src/components/ui/)
- Button.tsx: Primary, secondary, destructive variants
- Card.tsx: Property cards, profile cards, metric cards
- Form.tsx: Form layouts, validation, submission handling
- Input.tsx: Text, email, number, date, select inputs
- Modal.tsx: Overlay dialogs with header/body/footer
- Loader.tsx: Spinning indicators, skeleton loaders
- States.tsx: Loading, error, empty, success states
- Table.tsx: Sortable, filterable, paginated data tables
- Navigation.tsx: Menu structures, dropdowns, navigation links

## Screen Flow Patterns

### Property Discovery Flow
1. Landing/Home → Hero Search → Property Filters → Property Grid → Property Details
2. Alternative: Landing → Saved Properties → Property Details
3. AI-assisted: Landing → AI Chat → Property Recommendations → Property Details

### Lead Management Flow
1. Dashboard → Leads/List → Lead Card → Lead Detail → [Add Note/Schedule Task/Update Status]
2. Alternative: Global Search → Lead Search → Lead Detail
3. AI-assisted: Dashboard → AI Insights → Hot Lead Alerts → Lead Detail

### Property Listing Flow (Admin/Agent)
1. Dashboard → Properties → "New Property" → Property Editor (Step 1-4) → Publish/Save Draft
2. Alternative: Properties → Select Existing Property → Edit → Save Changes

### Appointment Scheduling Flow
1. Property Details → Schedule Visit → Date/Time Selection → Agent Assignment → Confirmation
2. Alternative: Calendar View → New Appointment → Property Selection → Details

### Notification Workflow
1. System Event → Notification Creation → Real-time Dropdown → User Action (Mark Read/View Details)
2. Alternative: Email/SMS Delivery → User Response → System Update

## Role-Based Screen Access Matrix

### Super Admin Access
- All screens including system settings, user management, AI configuration, notification rules
- Full administrative privileges

### Admin Access
- All management screens (properties, leads, agents, users, CMS, reports, AI config)
- Excludes system-level settings reserved for Super Admin

### Agent Access
- Property management (own listings), lead management (assigned leads), tasks, appointments, AI chat
- Limited administrative functions

### Customer/Buyer/Seller Access
- Property search, details, favorites, saved searches, AI chat, loan analysis, tour scheduling, notifications
- Profile management, message history

### Public/Unauthenticated Access
- Property search/listing (limited), property details (basic info), public pages, login/register

## Technical Notes on UI Implementation

### Current Technology Stack (to be migrated)
- React 18 with functional components and hooks
- TypeScript for type safety
- Tailwind CSS for utility-first styling
- Lucide React for iconography
- Framer Motion for animations (where implemented)
- Shadcn/UI patterns observed in component structure

### Migration Requirements to Next.js 15
- Convert existing components to Next.js App Router structure
- Implement React Server Components where appropriate for data fetching
- Maintain identical visual appearance and interaction patterns
- Preserve all existing component props and APIs
- Ensure responsive breakpoints match current implementation

### Accessibility Considerations (to be verified/implemented)
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios
- Focus management
- ARIA labels and roles

## Future Screen Considerations
Based on business requirements and industry standards, additional screens may be needed for:
- Mobile-specific views (if native apps developed)
- Advanced reporting builder
- AI model training/feedback interface
- Document signing/workflow automation
- Payment processing and escrow management
- Multi-language/localization support
- Accessibility compliance verification tools