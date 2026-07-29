# Property AI Studio - Navigation Flow

## Overview
This document outlines the primary user navigation flows within the Property AI Studio platform. It maps common user journeys, decision points, and system responses based on user roles and objectives.

## Navigation Principles

### Consistency
- Maintain consistent navigation patterns across similar user roles
- Standardized placement of primary navigation elements
- Predictable behavior for interactive elements

### Efficiency
- Minimize number of clicks to complete common tasks
- Provide shortcuts for frequently accessed features
- Implement global search functionality
- Logical grouping
- logical grouping steps
For progress wizardsindicate
- Clear processescompletion status
- Available help and support options

### Context Awareness
- Maintain user context throughout related tasks
- Provide breadcrumbs for hierarchical navigation
- Preserve form data when navigating away and returning
- Smart defaults based on user history and role

## Primary User Flows

### 1. User Authentication Flow
```mermaid
flowchart TD
    A[User visits /] --> B{Authenticated?}
    B -->|No| C[Show Landing Page with Login CTA]
    B -->|Yes| D{User Role}
    C --> E[Click Login Button]
    E --> F[Display Login Form]
    F --> G{Valid Credentials?}
    G -->|No| H[Show Error Message]
    H --> F
    G -->|Yes| I[Set Auth Token & Redirect]
    I --> J{Role = Admin?}
    J -->|Yes| K[Redirect to /admin/dashboard]
    J -->|No| L[Redirect to /customer/dashboard]
    K --> M[Load User Preferences & Data]
    L --> M
    M --> N[Display Role-Appropriate Dashboard]
```

### 2. Property Discovery Flow (Customer/Buyer)
```mermaid
flowchart TD
    A[Customer Dashboard] --> B{Intent}
    B -->|Browse Properties| C[Navigate to /properties]
    B -->|Search Specific| D[Use Hero Search Bar]
    B -->|View Saved| E[Go to /saved]
    B -->|AI Assistance| F[Open AI Chatbot]
    
    C --> G[Apply Filters via Sidebar]
    D --> H{Natural Language Query?}
    H -->|Yes| I[Process with AI Engine]
    H -->|No| J[Apply Keyword Filters]
    I --> K[Return Property Matches]
    J --> K
    K --> L[Display Property Grid]
    L --> M{Property of Interest?}
    M -->|Yes| N[Click Property Card]
    M -->|No| O[Refine Search/Filters]
    N --> P[Load Property Details]
    P --> Q{Action Desired?}
    Q -->|Contact Agent| R[Open Inquiry Form]
    Q -->|Schedule Tour| S[Open Schedule Visit Modal]
    Q -->|Save Favorite| T[Toggle Favorite Icon]
    Q -->|Loan Analysis| U[Open Loan Calculator]
    Q -->|Share| V[Generate Shareable Link]
    Q -->|Compare| W[Add to Comparison Tray]
    R --> X[Submit Inquiry → Notification Sent]
    S --> Y[Select Date/Time → Confirm Booking]
```

### 3. Property Listing Flow (Agent/Admin)
```mermaid
flowchart TD
    A[Agent Dashboard] --> B{Task}
    B -->|New Listing| C[Click "New Property" Button]
    B -->|Edit Existing| D[Find Property in List]
    B -->|Bulk Actions| E[Select Multiple Properties]
    C --> F[Launch Property Wizard - Step 1: Basic Info]
    D --> G[Click Edit Icon on Property Row]
    E --> H[Choose Action: Publish/Unpublish/Delete/etc.]
    F --> I[Enter: Title, Price, Location, Basics]
    I --> J[Validate Required Fields]
    J -->|Valid| K[Advance to Step 2: Media]
    J -->|Invalid| L[Show Inline Validation Errors]
    K --> M[Upload/Select Images & Videos]
    M --> N[Set Cover Image, Gallery Order]
    N --> O[Advance to Step 3: Amenities]
    O --> P[Select from Standard + Custom Amenities]
    P --> Q[Advance to Step 4: Location & Description]
    Q --> R[Enter Address, Map Pin, Neighborhood Details]
    R --> S[Write Property Description, Highlights]
    S --> T[Review All Sections]
    T --> U{Ready to Publish?}
    U -->|Yes| V[Set Status: Published/Draft/Scheduled]
    U -->|No| W[Save as Draft]
    V --> X[Property Live in System]
    W --> Y[Property Saved as Draft]
    X --> Z[Notify Marketing/Agents if Scheduled]
```

### 4. Lead Management Flow
```mermaid
flowchart TD
    A[Agent Dashboard] --> B{Focus Area}
    B -->|New Leads| C[View "New" Status Column]
    B -->|Follow-ups| D[Check Tasks/Calendar]
    B -->|Pipeline Review| E[View All Stages]
    C --> F[Lead Card Preview]
    D --> G[Task List View]
    E --> H[Kanban/List View Toggle]
    F --> I{Action on Lead?}
    G --> J{Task Due?}
    H --> K{Stage Transition Needed?}
    I -->|Quick View| L[Hover Card for Summary]
    I -->|Full Detail| M[Click to Open Lead Detail]
    J -->|Yes| N[Mark Complete/Reschedule]
    J -->|No| O[Proceed to Next Task]
    K -->|Yes| P[Drag to New Stage or Use Menu]
    K -->|No| Q[Continue Monitoring]
    L --> R[Decide: Deep Dive or Action]
    M --> S[Lead Detail View]
    S --> T{ACTIONS}
    T -->|Add Note| U[Open Notes Modal]
    T -->|Schedule Task| V[Create Task Modal]
    T -->|Update Status| W[Status Dropdown + Reason]
    T -->|Assign Agent| X[Agent Selector (if team)]
    T -->|Send Email| Y[Email Composer]
    T -->|Log Call| Z[Call Logging Form]
    U --> AA[Save Note → Activity Timeline Updated]
    V --> AB[Set Due Date/Priority/Reminder]
    AC --> AD[Notification Scheduled]
    AE --> AF[Email Sent → Tracking Enabled]
    AG --> AH[Call Logged → Transcript/Notes Saved]
```

### 5. AI-Assisted Workflow Flow
```mermaid
flowchart TD
    A[Any Screen] --> B{Need AI Assistance?}
    B -->|Property Search| C[Click AI Icon in Search Bar]
    B -->|General Questions| D[Open Floating Chatbot]
    B -->|Lead Insights| E[View AI Recommendations Panel]
    B -->|Market Analysis| F[Navigate to Analytics > AI Insights]
    C --> G[Natural Language Input: "Find 3-bed homes under $800k near schools"]
    D --> H[Conversational Interface]
    E --> I[Auto-generated Lead Scores & Suggestions]
    F --> J[Trend Predictions & Comparative Analysis]
    G --> K[Backend: Intent Extraction + Filter Mapping]
    K --> L[Return: Structured Filters + Property Matches]
    L --> M[Update Search Results UI]
    M --> N[Show: "Based on your request, I found..."]
    H --> O{User Response?}
    O -->|Refine Query| P[Continue Conversation]
    O -->|Select Property| Q[Navigate to Property Details]
    O -->|New Request| R[Start Fresh Conversation]
    I --> S[Review AI Suggestions]
    S -->|Accept| T[Apply Suggested Actions/Filters]
    S -->|Reject| U[Provide Feedback for Model Improvement]
    S -->|Modify| V[Adjust Parameters Manually]
    J --> W[View: Price Trends, Inventory Levels, Demand Indicators]
    W --> X{Actionable Insight?}
    X -->|Yes| Y[Create Campaign/Adjust Pricing/etc.]
    X -->|No| Z[Save for Future Reference]
```

### 6. Transaction Management Flow
```mermaid
flowchart TD
    A[Lead Converted to Opportunity] --> B[Create Property Transaction Record]
    B --> C{Gather Required Documentation}
    C -->|Property Docs| D[Upload Title Deed, Surveys, Certificates]
    C -->|Client Docs| E[Collect ID, Financial Statements, Pre-approval]
    C -->|Disclosures| F[Gather Property Disclosure Forms, HOA Docs]
    D --> G[Document Management System]
    E --> G
    F --> G
    G --> H{All Docs Complete?}
    H -->|No| I[Request Missing Items via Secure Portal]
    I --> J[Client Uploads Documents]
    J --> G
    H -->|Yes| K[Schedule Key Milestones]
    K --> L[Inspection Period: Schedule & Coordinate]
    L --> M[Appraisal: Order & Track]
    M --> N[Underwriting: Document Review]
    N --> O[Closing Preparation: Final Walkthrough]
    O --> P[Closing Day: Sign Documents, Transfer Funds]
    P --> Q[Post-Closing: Document Delivery, Follow-up Schedule]
    Q --> R[Request Review/Testimonial]
    R --> S[Mark as Closed in CRM]
```

### 7. Notification & Alert Flow
```mermaid
flowchart TD
    A[System Event Occurs] --> B{Event Type}
    B -->|New Lead Assigned| C[Determine Recipient]
    B -->|Price Change| D[Identify Interested Parties]
    B -->|Upcoming Tour| E[Check Attendees & Agents]
    B -->|Document Request| F[Identify Pending Actions]
    B -->|Milestone Approaching| G[Calculate Timing]
    B -->|Market Update| H[Determine Relevant Audience]
    C --> I[Check User Notification Preferences]
    D --> I
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J{Channels Enabled?}
    J -->|Email| K[Send Templated Email]
    J -->|SMS| L[Send SMS via Gateway]
    J -->|In-App| M[Create Notification Record]
    J -->|Push| N[Send Push Notification (if mobile/web enabled)]
    K --> O[Track: Sent, Delivered, Opened]
    L --> O
    M --> P[Display in Notifications Dropdown]
    N --> O
    O --> Q[User Action: View/Dismiss/Act Upon]
    Q -->|View Details| R[Navigate to Relevant Entity]
    Q -->|Take Action| S[Open Associated Workflow]
    Q -->|Dismiss| T[Mark as Read]
    Q -->|Snooze| U[Schedule for Later Reminder]
    R --> V[Context Preserved: Highlight Related Info]
    S --> W[Launch Appropriate Modal/Form]
    T --> X[Update Notification State]
    U --> Y[Return to Queue for Future Delivery]
```

### 8. Administrative Configuration Flow
```mermaid
flowchart TD
    A[Admin Dashboard] --> B{Configuration Area}
    B -->|User Management| C[Navigate to /users]
    B -->|Roles & Permissions| D[Manage Role Definitions]
    B -->|AI Settings| E[Go to /ai-config]
    B -->|Notification Rules| F[Access /notification-rules]
    B -->|System Integrations| G[Visit Integrations Page]
    B -->|Billing & Usage| H[Open Billing Dashboard]
    C --> I[View User List with Search/Filters]
    D --> J[View Role Matrix with Permission Grid]
    E --> K[Configure: Model Selection, Temperature, Prompts]
    F --> L[Build Rules: Trigger → Condition → Action]
    G --> H[Configure: API Keys, Webhooks, Field Mappings]
    H --> I[View: Subscription Tier, API Usage, Storage]
    I --> J[Action: Edit User Status/Role/Permissions]
    J --> K[Action: Save Role Definition]
    K --> L[Action: Test Rule with Sample Data]
    L --> M[Action: Activate/Deactivate Integration]
    M --> N[Action: Upgrade/Downgrade Plan, Add Ons]
    N --> O[Validation: Check for Conflicts/Errors]
    O --> P[Confirmation: Success Message + Preview]
    P --> Q[Propagation: Changes Applied System-Wide]
    Q --> R[Notification: Inform Affected Users if Significant]
```

## Decision Points & Conditional Logic

### Role-Based Navigation Decisions
```
Upon Login:
IF user.role IN [super_admin, admin] 
   THEN redirect to /admin/dashboard
   ELSE redirect to /customer/dashboard

IF user.status === 'pending_verification'
   THEN show verification modal
   ELSE proceed to dashboard

IF user.requires_password_change
   THEN force password reset flow
   ELSE normal access
```

### Feature Availability Gates
```
Feature Access Check:
IF user.plan tier >= required_tier
   AND feature.enabled === true
   AND (feature.roles IS EMPTY OR user.role IN feature.roles)
   THEN grant access
   ELSE show upgrade/permission denied message

Example: Advanced AI Analytics
Requires: Professional or Enterprise plan
Roles: admin, super_admin
```

### Workflow Progression Rules
```
Property Publishing:
IF all required sections complete
   AND media requirements met (min 1 image)
   AND address geocoded successfully
   THEN enable "Publish" button
   ELSE show missing requirements tooltip

Lead Status Transition:
IF moving to 'Offer' stage
   THEN require: offer amount, expiration date
   IF moving to 'Closed Won'
   THEN require: closing date, commission amount
   ELSE allow transition with optional notes

Appointment Scheduling:
IF selected time slot available
   AND agent confirmed
   AND property available for showing
   THEN confirm booking
   ELSE show conflicts and alternatives
```

### Error Handling & Recovery Paths
```
Form Submission Failure:
IF validation error
   THEN highlight specific fields with messages
   ELSE IF server error
   THEN show retry option with error ID
   ELSE IF network error
   THEN show offline queue option

Session Expiry:
IF JWT expired on API call
   THEN attempt refresh token flow
   IF refresh successful
   THEN retry original request
   ELSE redirect to login with session expired message

Data Conflict:
IF optimistic update conflicts with server state
   THEN show merge conflict resolution UI
   ELSE IF last-write-wins acceptable
   THEN show notification of overwrite
```

## Navigation State Management

### URL State Preservation
```
Filter States:
- Applied filters preserved in URL as query parameters
- Sort order and direction maintained in URL
- Pagination state reflected in URL page parameter
- Shared/bookmarkable views maintain exact state

Form States:
- Multi-step wizards use combination of URL step indicator + local storage
- Unsaved changes trigger beforeunload warning
- Auto-save drafts periodically to prevent loss

Search Context:
- Search queries stored in URL for sharability
- Facet selections preserved across pagination
- Last search restored on return to search page
```

### Breadcrumbs & Location Awareness
```
Dynamic Breadcrumbs:
Home > [Current Section] > [Current Subsection] > [Item Name]
Examples:
Home > Properties > Residential > Modern Waterfront Penthouse
Home > Leads > Hot Leads > John Smith - 4BR Estate
Home > Analytics > Market Trends > Q3 Price Forecast

Breadcrumb Behavior:
- Clickable navigates to parent level
- Current item displayed as plain text (non-clickable)
- Ellipsis (…) used for deep hierarchies (>3 levels)
- Hover tooltip shows full path for truncated breadcrumbs
```

### Back/Forward Button Behavior
```
State Preservation:
- Form inputs maintained via browser's back-forward cache (bfcache)
- Scroll position restored for content views
- Filter panels retain expanded/collapsed state
- Selected tabs in tabbed interfaces remembered

Exceptions:
- Multi-step wizards: Back typically goes to previous step
- Modal flows: Closing modal returns to triggering context
- Destructive actions: May require confirmation on return
```

## Mobile-Specific Navigation Patterns

### Touch-First Considerations
```
Minimum Touch Targets:
- All interactive elements ≥ 48x48dp
- Adequate spacing between touch targets
- Visual feedback on press (ripple/highlight effect)

Gesture Navigation:
- Swipe to navigate between timeline items (where applicable)
- Pull-to-refresh for compatible lists
- Long-press for contextual menus (edit/delete options)
- Horizontal swipe for image galleries (standard pattern)

Breakpoint Adaptations:
<div breakpoint="mobile">
  <!-- Bottom navigation bar for primary actions -->
  <!-- Collapsible sidebar via hamburger menu -->
  <!-- Prioritized content in single column -->
</div>
<div breakpoint="tablet">
  <!-- Hybrid approach: top nav + side drawer -->
  <!-- Expanded card views with side action panels -->
</div>
<div breakpoint="desktop">
  <!-- Full sidebar navigation -->
  <!-- Multi-column layouts -->
  <!-- Hover-dependent tooltips and previews -->
</div>
```

### Mobile-Optimized Flows
```
Property Search Mobile:
1. Search bar prominently placed at top
2. Filter button opens bottom sheet (not sidebar)
3. Results shown as cards with swipeable image gallery
4. Quick actions: heart (favorite), share, agent contact
5. Pull down to refresh, infinity scroll for more

Agent Dashboard Mobile:
1. Bottom navigation: Home | Leads | Calendar | Messages | Profile
2. Today's agenda shown prominently on home tab
3. Quick add buttons (+) for new leads, appointments, tasks
4. Collapsible sections for detailed views
```

## Accessibility in Navigation

### Keyboard Navigation
```
Tab Order:
1. Skip to main content link (visually hidden, appears on focus)
2. Main navigation (header or sidebar)
3. Primary page actions
4. Form fields in logical order
5. Secondary navigation/footer

Keyboard Shortcuts (Global):
- / : Focus global search
- ? : Show help modal
- Esc : Close modals/dropdowns
- Ctrl+S : Save current form (where applicable)
- Ctrl+N : New item (in list views)
- Arrow Keys : Navigate grids, date pickers, etc.

ARIA Management:
- Live regions for dynamic content updates
- Proper labeling of form controls
- Landmark regions (banner, nav, main, complementary, contentinfo)
- Skip links for bypassing repetitive navigation
```

### Screen Reader Considerations
```
Announcements:
- Page title changes on route navigation
- Form validation errors as they occur
- Successful submission confirmations
- Loading/completion status for long operations

Structure:
- Proper heading hierarchy (h1-h6) per page
- List semantics for item groups
- Table headers scoped correctly
- Form fieldsets and legends for grouping
```

## Performance-Optimized Navigation

### Predictive Preloading
```
Link Prefetching:
- Prefetch linked routes when viewport idle
- Prioritize above-the-fold links
- Adaptive prefetching based on user behavior patterns
- Consider data cost for metered connections

Data Pre-fetching:
- Anticipate next likely data needs based on current context
- Pre-load commonly accessed reference data
- Warm caches for predictive user journeys
```

### Transition Optimization
```
CSS-Based Transitions:
- Use transform and opacity for smooth animations
- Avoid layout-triggering properties (width, height, margin)
- Leverage will-change for known animated elements
- Respect prefers-reduced-motion user preference

Shared Element Transitions:
- Hero image transitions between list and detail views
- Avatar persistence in header during navigation
- Card-to-detail expansion effects (where appropriate)
```

## Internationalization & Localization Considerations

### Text Expansion/Contraction
```
UI must accommodate:
- German: ~30% longer than English
- Japanese: Vertical spacing considerations
- Arabic: Right-to-left layout mirroring
- Swedish: Compound word lengths

Navigation Impact:
- Sidebar width may need adjustment
- Button labels may wrap or truncate
- Tooltips and dialogs need flexible sizing
```

### Date/Time/Formatting
```
Date Display:
- Respect locale-specific formats (MM/DD/YYYY vs DD/MM/YYYY)
- Consider calendar system differences (Gregorian vs others)
- Timezone display with proper abbreviations

Number Formats:
- Decimal separators (, vs .)
- Digit grouping (thousands, lakhs, crores)
- Currency symbols placement
```

### RTL (Right-to-Left) Support
```
Layout Mirroring:
- Horizontal padding/margin reversal
- Icon direction flipping (arrows, progress indicators)
- Text alignment adjustment
- Column order reversal in tables

Testing:
- Fake bidi strings for development testing
- Actual Arabic/Hebrew speaker validation
- Confirm no hardcoded left/right assumptions
```

## Navigation Analytics & Optimization

### Key Metrics to Track
```
Task Completion:
- Time to complete core workflows (search, list, contact)
- Funnel conversion rates for multi-step processes
- Drop-off points in wizards and forms

Navigation Patterns:
- Most common entry points to features
- Frequently accessed screen sequences
- Search to detail to action conversion rates
- Back button usage indicating confusion or verification needs

Performance:
- Route change timing (initiation to interactive)
- Time to first meaningful interaction per screen
- Resource loading efficiency during navigation
```

### Heatmap & Click Analysis
```
Hot Zones:
- Primary navigation elements
- Call-to-action buttons
- Search and filter controls
- Profile/account accessible areas

Cold Zones:
- Underutilized secondary navigation
- Infrequently accessed settings
- Hidden or discoverability-challenged features

Improvement Opportunities:
- Promote commonly used but hard-to-find features
- Simplify frequently accessed workflows
- Remove or rework consistently ignored elements
```

## Fallback & Degraded Experience Handling

### Network Issues
```
Offline Detection:
- Show banner indicating offline status
- Queue applicable actions for later synchronization
- Allow viewing of cached data where permissible
- Disable mutating operations with clear explanation

Slow Connection:
- Reduce image quality/resolution where appropriate
- Defer non-critical resource loading
- Show skeleton loaders with estimated completion times
- Offer "lite" mode toggle for constrained environments
```

### Feature Disablement
```
Graceful Degradation:
- If AI service unavailable: show traditional search/filter UI
- If mapping service fails: show static address with manual entry option
- If notification service falls back: in-app only with polling indicator
- If file storage issues: show upload limits with retry mechanism

Maintenance Mode:
- Display scheduled maintenance banner with timing
- Allow read-only access to critical information where possible
- Block non-essential operations with clear explanation
- Provide estimated completion and contact for urgent needs
```

## Future Evolution Considerations

### Progressive Enhancement
```
Core Experience:
- Fully functional without JavaScript (where possible)
- Basic HTML forms and links for critical paths
- Enhanced with JS for better UX, not core functionality

Enhancement Layers:
- Level 1: Basic interactivity (form validation, dynamic loading)
- Level 2: Rich interfaces (drag-drop, real-time updates)
- Level 3: Advanced features (offline sync, predictive intelligence)
```

### Plugin/Extension Architecture (Future)
```
Extension Points:
- Custom field definitions for properties/leads
- Workflow automation triggers and actions
- Payment gateway integrations
- Third-party data enrichment services
- Custom report widgets and visualizations

Marketplace Considerations:
- Review and approval process for extensions
- Isolation and security boundaries
- Version compatibility management
- Usage analytics and billing integration
```

## Accessibility Validation Checklist

### WCAG 2.1 AA Compliance Points for Navigation
```
[ ] 1.3.1 Info and Relationships: Proper semantic markup
[ ] 1.3.2 Meaningful Sequence: Logical reading order
[ ] 1.3.3 Sensory Characteristics: Instructions don't rely solely on sensory cues
[ ] 1.4.1 Use of Color: Color not sole conveyor of information
[ ] 1.4.3 Contrast (Minimum): Text contrast ratio ≥ 4.5:1
[ ] 1.4.4 Resize Text: Text resizable to 200% without loss
[ ] 1.4.10 Reflow: Content doesn't require horizontal scrolling at 320px width
[ ] 1.4.11 Non-text Contrast: UI components contrast ≥ 3:1
[ ] 1.4.12 Text Spacing: Adjustable line height, paragraph spacing, etc.
[ ] 1.4.13 Content on Hover/Focus: Dismissible, hoverable, persistent
[ ] 2.1.1 Keyboard: All functionality available via keyboard
[ ] 2.1.2 No Keyboard Trap: Ability to navigate away using keyboard
[ ] 2.1.4 Character Key Shortcuts: Ability to turn off or remap
[ ] 2.2.1 Timing Adjustable: Adjustable time limits
[ ] 2.2.2 Pause, Stop, Hide: Ability to pause moving content
[ ] 2.3.1 Three Flashes or Below Threshold: No flashing content
[ ] 2.4.1 Bypass Blocks: Skip to main content mechanism
[ ] 2.4.2 Page Titled: Descriptive and informative page titles
[ ] 2.4.3 Focus Order: Logical focus navigation order
[ ] 2.4.4 Link Purpose (In Context): Link purpose determinable from context
[ ] 2.4.5 Multiple Ways: Multiple ways to locate web pages
[ ] 2.4.6 Headings and Labels: Descriptive headings and labels
[ ] 2.4.7 Focus Visible: Keyboard focus indicator visible
[ ] 3.1.1 Language of Page: Language identifier on html element
[ ] 3.1.2 Language of Parts: Language changes indicated
[ ] 3.2.1 On Focus: No context change on receiving focus
[ ] 3.2.2 On Input: No context change on changing input
[ ] 3.2.3 Consistent Navigation: Navigational mechanisms consistent
[ ] 3.2.4 Consistent Identification: Functional components consistently identified
[ ] 3.3.1 Error Identification: Errors clearly identified
[ ] 3.3.2 Labels or Instructions: Labels or instructions for fields
[ ] 3.3.3 Error Suggestion: Suggestions for fixing errors
[ ] 3.3.4 Error Prevention (Legal, Financial, Data): Reversible or checked
```

This completes the navigation flow documentation, mapping out how users move through the Property AI Studio platform to accomplish their goals across different roles and use cases.