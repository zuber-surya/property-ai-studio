# Property AI Studio - Route Map

## Overview
This document defines the application routing structure for the Property AI Studio platform. Based on the existing App.tsx implementation, the application uses role-based routing with separate navigation paths for Admin and Customer users.

## Routing Architecture
- **Role-Based Access Control**: Routes are dynamically rendered based on user role (admin/customer)
- **Next.js App Router**: Utilizing Next.js 15 App Router convention for route definitions
- **Protected Routes**: Authentication required for all application routes except login/public pages
- **Nested Layouts**: Shared layout components for header, footer, and authentication state

## Route Structure

### Public Routes (Accessible without authentication)
| Path | Component/Purpose | Authentication Required | Notes |
|------|-------------------|-------------------------|-------|
| `/` | Landing/Home Page | No | Public property showcase, search teaser |
| `/login` | Login Page | No | Authentication entry point |
| `/register` | Registration Page | No | New user signup (if enabled) |
| `/properties/[id]` | Property Details | Partial | Basic property info visible, full details require auth |
| `/about` | About Us | No | Company information |
| `/contact` | Contact Page | No | Inquiry form, contact details |
| `/privacy` | Privacy Policy | No | Legal documentation |
| `/terms` | Terms of Service | No | Legal documentation |

### Protected Routes (Authentication Required)
All paths under `/app/*` require authentication. After login, users are redirected based on their role.

#### Admin Routes (Role: admin or super_admin)
| Path | Component/Purpose | Required Role | Notes |
|------|-------------------|---------------|-------|
| `/admin/dashboard` | Admin Dashboard | Admin+ | KPIs, pipeline charts, quick actions |
| `/admin/properties` | Property Listings | Admin+ | Browse, search, filter all properties |
| `/admin/properties/new` | Create Property | Admin+ | Property creation wizard |
| `/admin/properties/[id]/edit` | Edit Property | Admin+ | Property modification interface |
| `/admin/properties/[id]` | Property Details (Admin View) | Admin+ | Detailed view with admin controls |
| `/admin/leads` | Lead Pipeline | Admin+ | Lead management, filtering, bulk actions |
| `/admin/leads/[id]` | Lead Detail | Admin+ | Complete lead profile and history |
| `/admin/agents` | Agent Directory | Admin+ | Agent profiles, performance metrics |
| `/admin/users` | User Management | Admin+ | User list, role assignment, status |
| `/admin/ai-config` | AI Configuration | Admin+ | AI model settings, prompts, FAQ management |
| `/admin/cms` | Content Management | Admin+ | Website content editor, publishing |
| `/admin/reports` | Reports & Analytics | Admin+ | Report builder, scheduled exports |
| `/admin/notification-rules` | Notification Configuration | Admin+ | Alert rule creation and management |
| `/admin/settings` | System Settings | Super Admin Only | Platform-wide configuration |

#### Customer Routes (Role: customer)
| Path | Component/Purpose | Required Role | Notes |
|------|-------------------|---------------|-------|
| `/customer/dashboard` | Customer Dashboard | Customer | Personalized homepage, quick actions |
| `/customer/properties` | Property Search & Grid | Customer | Full search, filtering, saved searches |
| `/customer/properties/[id]` | Property Details (Customer View) | Customer | Enhanced details, inquiry options |
| `/customer/saved` | Saved Properties/Favorites | Customer | Bookmarked property collections |
| `/customer/requirements` | Property Requirements | Customer | Saved search criteria, alerts |
| `/customer/history` | Activity History | Customer | Past searches, viewed properties, inquiries |
| `/customer/notifications` | Notification Center | Customer | Notification history, preferences |

### Modal/Dialog Routes (Non-URL, State-Based)
These are implemented as state-controlled modals rather than URL routes:

| Trigger | Component/Purpose | Available Roles | Notes |
|---------|-------------------|-----------------|-------|
| From Property Details | Schedule Visit Modal | All | Date/time selection, agent assignment |
| From Property Details | AI Loan Analysis Modal | All | Mortgage calculators, affordability analysis |
| From Header/User Menu | Add Lead Modal | Admin, Agent | Lead capture form |
| From Header/AI Chat Icon | AI Chatbot | All | Conversational AI assistant |
| From Notification Bell | Notifications Dropdown | All | Recent alerts, mark as read/actions |
| From Various Lists | Edit/Detail Modals | Role-dependent | Inline editing capabilities |

## Route Protection Strategy

### Authentication Guard
```typescript
// Pseudocode for route protection
function requireAuth({ children, requiredRoles }: { children: React.ReactNode; requiredRoles: UserRole[] }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return <LoadingSpinner />;
  if (!user) return <Redirect to="/login" />;
  
  // Role-based access control
  if (requiredRoles.length > 0 && !requiredUsers.includes(user.role)) {
    return <AccessDenied />;
  }
  
  return children;
}
```

### Route Groups in Next.js App Router
```
app/
├── layout.tsx              // Root layout (authentication context, headers/footers)
├─
├── (protected)/            // Protected route group
│   ├── layout.tsx          // Protected layout (requires auth)
│   ├── dashboard/          // Dashboard routes (role-based in component)
│   ├── properties/         // Property management
│   ├── leads/              // Lead management
│   ├── agents/             // Agent management  
│   ├── users/              // User management
│   ├── ai-config/          // AI configuration
│   ├── cms/                // Content management
│   ├── reports/            // Reporting
│   └── settings/           // System settings
│
├── (public)/               // Public route group
│   ├── layout.tsx          // Public layout (no auth required)
│   ├── page.tsx            // Home page
│   ├── login/              // Login page
│   ├── register/           // Registration page
│   └── properties/         // Public property browsing
│
├── api/                    // API routes (if using Next.js API routes)
│   └── ...                 // Backend API proxy or direct calls
│
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── globals.css             // Global styles
```

## Dynamic Route Parameters

### Parameterized Routes
| Pattern | Purpose | Validation | Examples |
|---------|---------|------------|----------|
| `/properties/:id` | Individual property view | UUID or slug validation | `/properties/prop-123`, `/properties/modern-waterfront-penthouse` |
| `/leads/:id` | Individual lead view | UUID validation | `/leads/lead-456` |
| `/agents/:id` | Individual agent profile | UUID validation | `/agents/agent-789` |
| `/users/:id` | Individual user management | UUID validation | `/users/user-101` |
| `/reports/:id` | Individual report view/run | UUID or slug validation | `/reports/monthly-sales` |

## Query Parameter Patterns

### Search & Filtering
```
GET /properties? 
  propertyType=residential& 
  priceMin=500000& 
  priceMax=2000000& 
  bedrooms=3& 
  bathrooms=2& 
  location=miami& 
  amenities=pool,gym& 
  sortBy=price-asc& 
  page=1& 
  limit=20
```

### Pagination Standard
```
Page-based pagination:
  page: current page number (1-indexed)
  limit: items per page (default 20, max 100)

Alternative cursor-based:
  cursor: encoded pointer to starting point
  limit: number of items to return
```

### Sorting Options
Consistent sorting API across list views:
- `relevance`: AI-powered matching score (default for search)
- `date-asc`: Oldest first
- `date-desc`: Newest first  
- `price-asc`: Low to high price
- `price-desc`: High to low price
- `name-asc`: Alphabetical A-Z
- `name-desc`: Alphabetical Z-A

## Route Transition & Navigation Patterns

### Breadcrumbs
Implemented for nested navigation:
```
Home > Properties > Property Details
Home > Leads > Lead Details > Activity Timeline
Dashboard > Analytics > Custom Report Builder
```

### Navigation Components
- **Header Navbar**: Global search, notifications, user menu, quick actions
- **Admin Sidebar**: Collapsible navigation for admin sections (9 main tabs as per original design)
- **Customer Sidebar**: Navigation for customer sections (dashboard, properties, saved, etc.)
- **Mobile Navigation**: Hamburger menu converting to off-canvas sidebar on small screens
- **Footer Navigation**: Legal links, social media, company info

## URL Structure Guidelines

### Best Practices
1. Use kebab-case for all URL segments (`/property-details` not `/propertyDetails`)
2. Use plural nouns for resources (`/properties` not `/property`)
3. Use HTTP verbs implicitly through UI actions (POST to `/properties` for creation)
4. Avoid implementation details in URLs (`/admin/add-property` → `/properties/new`)
5. Include versioning for API endpoints if using Next.js API routes (`/api/v1/properties`)

### RESTful Principles Applied
- **GET** `/properties` - Retrieve list of properties
- **GET** `/properties/:id` - Retrieve specific property
- **POST** `/properties` - Create new property
- **PUT** `/properties/:id` - Update specific property
- **DELETE** `/properties/:id` - Delete specific property
- **GET** `/properties/:id/similar` - Get related properties
- **GET** `/properties/:id/history` - Get price/history changes

## Client-Side Routing Behavior

### Next.js Navigation
- Uses `next/link` for client-side transitions
- Implements `useRouter()` for programmatic navigation
- Handles scroll restoration on navigation
- Implements route prefetching for links in viewport

### Loading States
- Route-level loading via `loading.js` files in route segments
- Skeleton loaders for content while data fetches
- Optimistic UI updates where appropriate

### Error Handling
- `error.js` files for route-specific error boundaries
- Global error boundary for unexpected failures
- Retry mechanisms for transient failures
- User-friendly error messages with support options

## SEO Considerations

### Public-Facing Routes
- Server-side rendering for property listings and details
- Structured data markup (Schema.org RealEstateListing)
- Dynamic meta titles and descriptions
- Open Graph tags for social sharing
- Canonical URLs to prevent duplicate content
- XML sitemap generation
- Robots.txt configuration

### Authentication-Aware SEO
- Public property data indexed, user-specific data excluded
- Login walls for sensitive areas don't impede SEO of public content
- Proper HTTP status codes (401, 403) for auth-protected endpoints

## Internationalization & Localization (Future)
```
Path structure for i18n:
/en/properties/property-name
/es/propiedades/nombre-de-la-propiedad
/fr/properties/nom-de-la-propriete
```

### Locale Detection
- Browser language preference
- User profile setting
- Geographic IP-based suggestion
- Manual language selector in footer

## Accessibility in Routing
- Focus management on route transitions
- Skip-to-content links for keyboard navigation
- ARIA live regions for dynamic route changes
- Page titles updated for screen reader announcements
- Proper heading hierarchy preserved across routes

## Route Performance Optimization
- Code splitting at route level
- Prefetching of linked routes in viewport
- Server components for data-heavy routes
- Streaming support for slow data fetching
- Cache headers for static-ish content
- Edge functions for geolocation-based routing (future)

## Migration Notes from Current Implementation

### Changes from React Router to Next.js App Router
1. **File-based routing**: Routes defined by filesystem structure instead of route configuration objects
2. **Server Components**: Opportunity to move data fetching to server for better performance
3. **Streaming**: Ability to stream UI chunks as data becomes available
4. **Route Groups**: Logical grouping without affecting URL paths
5. **Loading/Error States**: Built-in conventions for loading.js and error.js files
6. **Parallel Routes**: Potential for complex layouts (slots) - not immediately needed
7. **Intercepting Routes**: For contextual navigation (like modals preserved in URL) - advanced feature

### Preserved Functionality
- All existing UI components and their props maintained
- Identical visual appearance and interaction patterns
- Same role-based access control logic
- Equivalent data fetching and state management patterns
- Preserved URL structure where beneficial for SEO/bookmarks
- Maintained browser history and back/forward functionality

## Testing Considerations for Routes

### Unit Tests
- Route protection logic (auth and role validation)
- Redirect behavior for unauthorized access
- Parameter validation and parsing
- Query string handling

### Integration Tests
- End-to-end user flows through multiple routes
- Authentication state persistence across route changes
- Modal interactions that don't change URL
- Browser back/forward button behavior
- Direct URL access (bookmark/deep link testing)

### Performance Tests
- Time-to-interactive for each route type
- Bundle size per route entry point
- Data fetching efficiency
- Memory leak detection during route transitions