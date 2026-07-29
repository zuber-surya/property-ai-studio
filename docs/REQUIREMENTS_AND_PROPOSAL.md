# Property AI Studio — Requirements & Proposal

> **Source of Truth (SOT)** document for scope, phases, deliverables, and progress tracking.
> Last updated: 2026-07-29

---

## 1. Executive Summary

Property AI Studio is an AI-powered real estate platform for buyers, sellers, agents, and administrators. It unifies property management, CRM, AI-driven search, lead management, marketing, analytics, and administration into a single product.

**Core differentiation:** Google Gemini-powered natural language property search and conversational assistant.

---

## 2. Problem Statement

Real estate professionals juggle fragmented tools for listing, search, lead capture, client communication, and reporting. Buyers struggle with rigid search filters that don't match how they think about homes. No single platform combines CRM, AI search, and transaction management with a modern UX.

---

## 3. Solution

A web platform with:

- AI-powered natural language property search (Google Gemini)
- Full CRM for leads, contacts, and pipeline management
- Property listing creation, management, and media galleries
- Role-based dashboards (Admin, Agent, Customer)
- Appointment scheduling and tour management
- Notification engine, CMS, and analytics
- Responsive design across devices

---

## 4. Technology Stack

| Layer | Technology |
|-------|-----------|
| UI prototype (existing) | React 19, Vite, Express, Tailwind CSS, Lucide, Framer Motion |
| Production frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS |
| Production backend | FastAPI, Python 3.13, SQLAlchemy 2.x, Pydantic v2 |
| Database | PostgreSQL 15, Alembic migrations |
| AI | Google Gemini API (`@google/genai`) |
| DevOps | Docker, Docker Compose |
| State management | Zustand (frontend), React Query (server state) |
| Auth | JWT (access + refresh tokens), bcrypt, python-jose |

---

## 5. User Roles

| Role | Access |
|------|--------|
| Super Admin | Full system — config, users, audit, all data |
| Admin | Org-level — users, roles, CMS, reports, AI config, settings |
| Agent | Own properties, assigned leads, tasks, tours, performance |
| Customer | Search, favorites, inquiries, chat, loan analysis, profile |
| Guest | Limited property browsing, public pages, registration |

---

## 6. Existing Assets (Design Prototype)

A fully designed and functional React application exists under `/src` with mock data and Express + Gemini AI backend (`server.ts`). This is the design and interaction reference for production migration.

### Screens already designed and implemented in `/src`:

| Category | Components |
|----------|-----------|
| Auth | `LoginPage` |
| Customer | `CustomerDashboardView`, `HeroSearch`, `PropertyFilters`, `PropertyGrid`, `PropertyDetails` |
| Admin Dashboard | `AdminDashboard`, `AdminSidebar` |
| Admin Properties | `AdminPropertiesView`, `AdminPropertyEditor` |
| Admin CRM | `ClientsView`, `AdminLeadDetailView`, `AddLeadModal` |
| Admin Agents/Users | `AdminAgentsView`, `AdminUsersView` |
| Admin Config | `AdminAIConfigView`, `AdminNotificationRulesView`, `AdminCMSView`, `AdminReportsView` |
| AI Features | `AIChatbot`, `AILoanAnalysisModal` |
| Scheduling | `ScheduleVisitModal` |
| Analytics | `AnalyticsView`, `TasksView` |
| Shared UI | `Header`, `Footer`, `Button`, `Card`, `Input`, `Form`, `Modal`, `Table`, `Layout`, `Navigation`, `Loader`, `States`, `SkeletonLoader`, `EmptySearchState`, `NotificationsDropdown` |
| Data | `data/properties.ts`, `data/leads.ts` |
| Types | `types.ts` (all TypeScript interfaces) |

### Express AI API endpoints (prototype):

| Endpoint | Purpose |
|----------|---------|
| `POST /api/search` | NLP property search via Gemini |
| `POST /api/chat` | Conversational AI assistant |
| `POST /api/loan-analysis` | Mortgage affordability analysis |
| `GET /api/health` | Health check |

---

## 7. Build Phases

### Phase 0 — Discovery & Planning ✅ COMPLETE

| Deliverable | Status |
|-------------|--------|
| Project overview | ✅ |
| Stakeholder analysis | ✅ |
| UI screen inventory (from `/src`) | ✅ |
| Route map (Next.js App Router) | ✅ |
| Navigation flow | ✅ |
| User role matrix | ✅ |
| Feature inventory (150+ features cataloged) | ✅ |
| MVP scope definition | ✅ |
| Future scope | ✅ |
| Dependency map | ✅ |
| Risk register | ✅ |
| Project glossary | ✅ |

**Artifacts:** `docs/phase-0/01–12_*.md`

---

### Phase 1 — Project Initialization ✅ COMPLETE

| Task | Status |
|------|--------|
| Backend scaffold: FastAPI app with layered architecture | ✅ |
| Frontend scaffold: Next.js 15 with App Router | ✅ |
| Docker Compose: frontend + backend + PostgreSQL | ✅ |
| Config management: pydantic-settings, `.env` | ✅ |
| Database setup: SQLAlchemy, Alembic, session factory | ✅ |
| CORS middleware | ✅ |
| Makefile for common commands | ✅ |

**Artifacts:** `docker-compose.yml`, `Makefile`, `backend/app/core/config.py`, `backend/Dockerfile`, `frontend/Dockerfile`

---

### Phase 2 — Authentication & User Model ⚠️ PARTIAL

| Task | Status |
|------|--------|
| User model (email, password_hash, is_active, soft delete) | ✅ |
| Alembic migration: `users` table | ✅ |
| Password hashing (bcrypt) | ✅ |
| JWT access + refresh token helpers | ✅ |
| `POST /auth/register` endpoint | ✅ |
| `POST /auth/token` endpoint (login) | ✅ |
| `POST /auth/refresh` endpoint | ✅ |
| `get_current_user` dependency | ✅ |
| User schema (Pydantic) | ✅ |
| RBAC roles/permissions model | ❌ |
| Frontend auth context & protected routes | ❌ |
| Frontend login/register pages (Next.js) | ❌ |

---

### Phase 3 — Database Schema Expansion ✅ COMPLETE

| Task | Status |
|------|--------|
| Property model (title, price, address, beds, baths, sqft, type, agent FK) | ✅ |
| Agent model (name, email, phone, profile image) | ✅ |
| PropertyAmenity model | ✅ |
| NearbyLandmark model | ✅ |
| PropertyImage model | ✅ |
| Alembic migration: `000000000002` | ✅ |

**Tables:** `users`, `agents`, `properties`, `property_amenities`, `nearby_landmarks`, `property_images`

---

### Phase 4 — Service & Repository Layer ✅ COMPLETE

| Task | Status |
|------|--------|
| BaseRepository (generic CRUD) | ✅ |
| PropertyRepository, AgentRepository, AmenityRepo, LandmarkRepo, ImageRepo | ✅ |
| BaseService (generic CRUD) | ✅ |
| PropertyService, AgentService, AmenityService, LandmarkService, ImageService | ✅ |
| Pydantic schemas for all models | ✅ |
| `__init__.py` exports | ✅ |

---

### Phase 5 — API Endpoints ⚠️ PARTIAL

| Task | Status |
|------|--------|
| Auth router (`/auth`) | ✅ |
| Property CRUD router (`/properties`) | ✅ |
| Agent CRUD router (`/agents`) | ✅ |
| PropertyAmenity router (`/property-amenities`) | ✅ |
| NearbyLandmark router (`/nearby-landmarks`) | ✅ |
| PropertyImage router (`/property-images`) | ✅ |
| API router aggregation (`api/v1/api.py`) | ✅ |
| Lead endpoints | ❌ |
| Search/filter endpoints | ❌ |
| Favorites endpoints | ❌ |
| AI endpoints (Gemini) | ❌ |
| Admin-specific endpoints | ❌ |
| Pagination, sorting, error handling polish | ❌ |

---

### Phase 6 — Frontend Migration 🔲 NOT STARTED

Migrate designed `/src` components into `frontend/` Next.js App Router structure.

| Task | Status |
|------|--------|
| App layout (header, footer, sidebar) | ❌ |
| Auth pages (login, register) + auth context | ❌ |
| Customer: property search, grid, details | ❌ |
| Customer: dashboard, favorites | ❌ |
| Admin: dashboard, sidebar navigation | ❌ |
| Admin: properties list + editor | ❌ |
| Admin: leads/clients pipeline + detail | ❌ |
| Admin: agents, users management | ❌ |
| Admin: AI config, CMS, reports, notifications | ❌ |
| Shared UI components (Button, Card, Modal, Table, etc.) | ❌ |
| API integration (replace mock data with API calls) | ❌ |
| Loading states, error boundaries, skeleton loaders | ❌ |
| Dark/light mode | ❌ |
| Responsive design verification | ❌ |

---

### Phase 7 — AI Integration 🔲 NOT STARTED

Port AI features from Express prototype to FastAPI backend and wire into Next.js frontend.

| Task | Status |
|------|--------|
| Gemini client setup in FastAPI | ❌ |
| `POST /api/v1/search` — NLP property search | ❌ |
| `POST /api/v1/chat` — Conversational assistant | ❌ |
| `POST /api/v1/loan-analysis` — Mortgage analysis | ❌ |
| Frontend: AI chatbot component | ❌ |
| Frontend: AI search bar integration | ❌ |
| Frontend: loan analysis modal | ❌ |

---

### Phase 8 — Lead & CRM Features 🔲 NOT STARTED

| Task | Status |
|------|--------|
| Lead model + migration | ❌ |
| Lead CRUD endpoints | ❌ |
| Lead capture form (property pages) | ❌ |
| Lead pipeline/list view (admin) | ❌ |
| Lead detail view | ❌ |
| Contact management | ❌ |
| Basic lead status workflow | ❌ |
| Notification on new lead | ❌ |

---

### Phase 9 — Admin & Platform Features 🔲 NOT STARTED

| Task | Status |
|------|--------|
| RBAC: roles table, permission checks, middleware | ❌ |
| User management UI (create, edit, deactivate, assign roles) | ❌ |
| Notification rules engine | ❌ |
| Basic CMS (static content pages) | ❌ |
| System health dashboard | ❌ |
| Analytics/reports views | ❌ |
| Appointment/tour scheduling | ❌ |

---

### Phase 10 — Testing, QA & Deployment 🔲 NOT STARTED

| Task | Status |
|------|--------|
| Backend unit tests (pytest) | ❌ |
| Frontend tests (Vitest + React Testing Library) | ❌ |
| API integration tests | ❌ |
| RBAC permission tests | ❌ |
| Security audit (OWASP basics) | ❌ |
| Performance benchmarks (<2s page load) | ❌ |
| CI/CD pipeline (GitHub Actions) | ❌ |
| Staging deployment | ❌ |
| Production deployment docs | ❌ |
| Monitoring & error tracking | ❌ |

---

## 8. MVP Feature Matrix

Features required for MVP launch, mapped to build phases:

| Feature ID | Feature | Phase | Status |
|------------|---------|-------|--------|
| AUTH-001 | Email/password registration | 2 | ✅ |
| AUTH-002 | Login/logout (JWT) | 2 | ✅ |
| AUTH-005 | Basic RBAC (admin/user) | 9 | ❌ |
| PROP-001 | Property listing creation | 5+6 | ⚠️ API only |
| PROP-002 | Property search with filters | 5+6 | ❌ |
| PROP-003 | Property details view | 6 | ❌ |
| PROP-005 | Property favorites | 5+6 | ❌ |
| AI-001 | Natural language search | 7 | ❌ |
| AI-002 | AI chatbot | 7 | ❌ |
| CRM-001 | Lead capture form | 8 | ❌ |
| CRM-002 | Lead list view | 8 | ❌ |
| CRM-004 | Contact management | 8 | ❌ |
| ADM-001 | User management | 9 | ❌ |
| ADM-004 | Notification system | 9 | ❌ |
| ADM-005 | Basic CMS | 9 | ❌ |
| ADM-013 | System health dashboard | 9 | ❌ |

---

## 9. Phase Timeline (Estimated)

| Phase | Duration | Depends on |
|-------|----------|-----------|
| 0 — Discovery | ✅ Done | — |
| 1 — Initialization | ✅ Done | — |
| 2 — Auth | 1 week to finish | Phase 1 |
| 3 — Schema | ✅ Done | Phase 1 |
| 4 — Services | ✅ Done | Phase 3 |
| 5 — API endpoints | 1 week to finish | Phase 4 |
| 6 — Frontend migration | 2–3 weeks | Phase 2, 5 |
| 7 — AI integration | 1 week | Phase 5, 6 |
| 8 — Lead/CRM | 1–2 weeks | Phase 5, 6 |
| 9 — Admin features | 1–2 weeks | Phase 2, 6 |
| 10 — Testing & deploy | 1–2 weeks | All above |

**Estimated total remaining: 7–11 weeks**

---

## 10. Post-MVP Roadmap

| Release | Focus | Timeline |
|---------|-------|----------|
| 1.1 | Enhanced property features (comparison, bulk ops, import/export, geolocation) | Months 3–4 |
| 1.2 | AI power-ups (lead scoring, recommendations, smart descriptions, image enhancement) | Months 3–4 |
| 1.3 | CRM enhancements (scoring engine, activity timeline, scheduling, messaging, segmentation) | Months 5–6 |
| 1.4 | Marketing (email campaigns, SMS, social sharing, landing pages, drip campaigns) | Months 5–6 |
| 2.0 | Transactions (offers, escrow, documents, e-signature, closing) | Months 7+ |
| 2.x | Financial management, multi-tenancy, PWA/mobile, localization | Months 9+ |

---

## 11. Risk Summary

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| AI search quality insufficient | High | Medium | Prompt engineering, template fallbacks, user feedback loop |
| Scope creep before MVP | High | High | Strict phase adherence, this SOT doc as gate |
| Frontend migration takes longer than estimated | Medium | Medium | Reuse `/src` components directly, incremental migration |
| User adoption resistance | Medium | Medium | Focus on lead capture pain point, agent onboarding |
| Gemini API cost/availability | Low | Low | Usage monitoring, alternative LLM fallback |
| Data quality with empty DB | Medium | High | Seed scripts, CSV import early, mock data for demo |

---

## 12. Success Criteria (MVP)

- **Performance:** <2s average page load
- **Uptime:** 99.5%+
- **Security:** No critical vulnerabilities, JWT validated, inputs sanitized
- **Coverage:** >80% unit test coverage on core business logic
- **User flows validated:**
  - Agent creates property → published
  - Buyer searches (text + NLP) → views details → submits inquiry
  - Agent views/manages leads
  - Admin manages users, views notifications

---

## 13. Reference Documents

| Document | Location |
|----------|----------|
| Project overview | `docs/phase-0/01_PROJECT_OVERVIEW.md` |
| Stakeholder analysis | `docs/phase-0/02_STAKEHOLDER_ANALYSIS.md` |
| UI screen inventory | `docs/phase-0/03_UI_SCREEN_INVENTORY.md` |
| Route map | `docs/phase-0/04_ROUTE_MAP.md` |
| Navigation flow | `docs/phase-0/05_NAVIGATION_FLOW.md` |
| User role matrix | `docs/phase-0/06_USER_ROLE_MATRIX.md` |
| Feature inventory | `docs/phase-0/07_FEATURE_INVENTORY.md` |
| MVP scope | `docs/phase-0/08_MVP_SCOPE.md` |
| Future scope | `docs/phase-0/09_FUTURE_SCOPE.md` |
| Dependency map | `docs/phase-0/10_DEPENDENCY_MAP.md` |
| Risk register | `docs/phase-0/11_RISK_REGISTER.md` |
| Project glossary | `docs/phase-0/12_PROJECT_GLOSSARY.md` |
| UI prototype | `/src` (Vite + React + Express) |
| Backend app | `backend/app/` (FastAPI) |
| Frontend app | `frontend/` (Next.js 15) |
