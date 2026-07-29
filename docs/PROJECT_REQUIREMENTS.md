# Property AI Studio — Software Requirements Specification (SRS)

**Version:** 1.0
**Date:** 2026-07-29
**Status:** Draft
**Classification:** Internal

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Architecture](#3-system-architecture)
4. [User Roles & Access Control](#4-user-roles--access-control)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Data Requirements](#7-data-requirements)
8. [External Interfaces](#8-external-interfaces)
9. [UI/UX Requirements](#9-uiux-requirements)
10. [Constraints & Assumptions](#10-constraints--assumptions)
11. [Acceptance Criteria](#11-acceptance-criteria)
12. [Glossary](#12-glossary)

---

## 1. Introduction

### 1.1 Purpose

This document defines the functional and non-functional requirements for Property AI Studio, an AI-powered real estate platform. It serves as the formal specification for development, testing, and acceptance.

### 1.2 Scope

Property AI Studio is a web application that combines property management, CRM, and AI-powered features into a unified platform for real estate professionals and their clients.

**In scope:**
- Property listing, search, and management
- AI-powered natural language search and chatbot (Google Gemini)
- Lead capture, pipeline management, and CRM
- Role-based dashboards (Admin, Agent, Customer)
- User authentication and authorization (RBAC)
- Notification engine, CMS, and analytics
- Appointment scheduling and tour management

**Out of scope (MVP):**
- Native mobile applications
- Multi-tenancy / white-labeling
- Payment processing and escrow
- E-signature / document signing
- Localization / multi-language support

### 1.3 Intended Audience

| Audience | Usage |
|----------|-------|
| Development team | Implementation reference |
| QA engineers | Test case derivation |
| Product owner | Scope validation and sign-off |
| Stakeholders | Feature understanding and acceptance |

### 1.4 Definitions & Abbreviations

| Term | Definition |
|------|-----------|
| MVP | Minimum Viable Product |
| RBAC | Role-Based Access Control |
| NLP | Natural Language Processing |
| CRM | Customer Relationship Management |
| JWT | JSON Web Token |
| SRS | Software Requirements Specification |
| CRUD | Create, Read, Update, Delete |
| CMS | Content Management System |

---

## 2. Overall Description

### 2.1 Product Perspective

Property AI Studio replaces fragmented tooling (spreadsheets, email, separate CRM, manual search portals) with a single platform. Its core differentiator is Gemini-powered natural language property search that converts conversational queries into structured filter results.

### 2.2 Product Functions (High-Level)

| Function | Description |
|----------|-------------|
| Property management | Create, edit, publish, and search real estate listings |
| AI search | Natural language queries converted to property filter matches |
| AI chatbot | Conversational assistant for property questions |
| AI loan analysis | Mortgage affordability calculator with AI insights |
| Lead management | Capture, track, qualify, and manage prospect leads |
| CRM | Contact management, activity tracking, pipeline views |
| User management | Registration, authentication, role assignment |
| Admin dashboard | KPIs, pipeline analytics, recent activity, quick actions |
| Customer dashboard | Saved properties, search history, AI access, notifications |
| Notification system | In-app notifications with configurable rules |
| CMS | Static content management (About, Contact, policies) |
| Reporting | Standard reports, analytics views, data export |
| Scheduling | Property tour booking with agent availability |

### 2.3 User Classes

| User Class | Population | Frequency | Technical Skill |
|------------|-----------|-----------|----------------|
| Super Admin | 1–2 | Daily | High |
| Admin | 2–5 | Daily | Medium–High |
| Agent | 10–50 | Daily | Medium |
| Customer (Buyer/Seller) | 100–10,000 | Variable | Low–Medium |
| Guest (unauthenticated) | Unlimited | Variable | Low |

### 2.4 Operating Environment

- **Client:** Modern web browser (Chrome, Firefox, Safari, Edge — latest 2 versions)
- **Server:** Linux containers (Docker), cloud-hosted or on-premises
- **Database:** PostgreSQL 15+
- **Runtime:** Python 3.11+ (backend), Node.js 20+ (frontend)

### 2.5 Dependencies

| Dependency | Purpose | Criticality |
|-----------|---------|-------------|
| Google Gemini API | NLP search, chatbot, loan analysis | High |
| PostgreSQL | Primary data store | Critical |
| Docker | Containerized deployment | High |

---

## 3. System Architecture

### 3.1 Architecture Style

Layered monolith with clean separation:

```
┌─────────────────────────────────────────────┐
│              Next.js 15 Frontend            │
│         (App Router, React 19, TS)          │
├─────────────────────────────────────────────┤
│            REST API (JSON over HTTPS)       │
├─────────────────────────────────────────────┤
│              FastAPI Backend                │
│  ┌──────────┬───────────┬──────────┐       │
│  │ API Layer│  Service  │Repository│       │
│  │ (Routers)│  (Logic)  │  (Data)  │       │
│  └──────────┴───────────┴──────────┘       │
├─────────────────────────────────────────────┤
│        PostgreSQL + Alembic Migrations      │
├─────────────────────────────────────────────┤
│           Google Gemini API (AI)            │
└─────────────────────────────────────────────┘
```

### 3.2 Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend framework | Next.js (App Router) | 15.x |
| UI library | React | 19.x |
| Language (frontend) | TypeScript | 5.8+ |
| Styling | Tailwind CSS | 4.x |
| State (client) | Zustand | 4.x |
| State (server) | React Query | 5.x |
| Backend framework | FastAPI | 0.115+ |
| Language (backend) | Python | 3.13 |
| ORM | SQLAlchemy | 2.0+ |
| Validation | Pydantic | 2.7+ |
| Migrations | Alembic | 1.13+ |
| Auth | python-jose (JWT), bcrypt | — |
| Database | PostgreSQL | 15 |
| AI | Google Gemini (`@google/genai`) | latest |
| Containerization | Docker, Docker Compose | — |
| Icons | Lucide React | — |
| Animation | Framer Motion | — |

### 3.3 Backend Layer Responsibilities

| Layer | Responsibility | Location |
|-------|---------------|----------|
| API (Routers) | HTTP handling, request validation, response formatting | `backend/app/api/` |
| Services | Business logic, orchestration, authorization checks | `backend/app/services/` |
| Repositories | Database queries, CRUD operations | `backend/app/repositories/` |
| Models | SQLAlchemy table definitions | `backend/app/models/` |
| Schemas | Pydantic request/response models | `backend/app/schemas/` |
| Core | Config, security helpers | `backend/app/core/` |

---

## 4. User Roles & Access Control

### 4.1 Role Hierarchy

```
Super Admin → Admin → Agent → Customer → Guest
```

### 4.2 Role Permissions Summary

| Capability | Super Admin | Admin | Agent | Customer | Guest |
|-----------|:-----------:|:-----:|:-----:|:--------:|:-----:|
| View all properties | ✓ | ✓ | Own/assigned | Published | Limited |
| Create/edit properties | ✓ | ✓ | Own | ✗ | ✗ |
| View all leads | ✓ | ✓ | Own/assigned | ✗ | ✗ |
| Create leads | ✓ | ✓ | ✓ | ✗ | ✗ |
| Submit inquiry (lead capture) | ✓ | ✓ | ✓ | ✓ | ✗ |
| Manage users | ✓ | ✓ | ✗ | ✗ | ✗ |
| Assign roles | ✓ | ✓ | ✗ | ✗ | ✗ |
| AI NLP search | ✓ | ✓ | ✓ | ✓ | Limited |
| AI chatbot | ✓ | ✓ | ✓ | ✓ | Limited |
| AI config/tuning | ✓ | ✓ | ✗ | ✗ | ✗ |
| CMS management | ✓ | ✓ | ✗ | ✗ | ✗ |
| Reports & analytics | ✓ | ✓ | Own | Limited | ✗ |
| Notification rules | ✓ | ✓ | ✗ | ✗ | ✗ |
| System settings | ✓ | Limited | ✗ | ✗ | ✗ |
| Favorites / saved properties | ✓ | ✓ | ✓ | ✓ | ✗ |
| Schedule tour | ✓ | ✓ | ✓ | Request | ✗ |

### 4.3 Authentication Requirements

| Requirement | Detail |
|-------------|--------|
| AUTH-R01 | Passwords hashed with bcrypt (min cost 12) |
| AUTH-R02 | JWT access token (configurable expiry, default 8 days) |
| AUTH-R03 | JWT refresh token (configurable expiry, default 30 days) |
| AUTH-R04 | Token validation on every protected endpoint |
| AUTH-R05 | Email must be unique per account |
| AUTH-R06 | Soft-delete for user deactivation (not permanent delete) |
| AUTH-R07 | CORS restricted to configured origins |

---

## 5. Functional Requirements

### 5.1 Authentication & User Management

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-AUTH-001 | System shall allow user registration with email and password | Must | ✓ |
| FR-AUTH-002 | System shall authenticate users and issue JWT access + refresh tokens | Must | ✓ |
| FR-AUTH-003 | System shall support token refresh without re-authentication | Must | ✓ |
| FR-AUTH-004 | System shall enforce role-based access on all protected endpoints | Must | ✓ |
| FR-AUTH-005 | Admin shall be able to create, edit, deactivate users | Must | ✓ |
| FR-AUTH-006 | Admin shall be able to assign roles to users | Must | ✓ |
| FR-AUTH-007 | System shall redirect users to role-appropriate dashboard after login | Must | ✓ |
| FR-AUTH-008 | System shall support password reset via email | Should | ✗ |
| FR-AUTH-009 | System shall support multi-factor authentication (TOTP) | Could | ✗ |
| FR-AUTH-010 | System shall track login attempts and block after threshold | Should | ✗ |

### 5.2 Property Management

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-PROP-001 | Agent/Admin shall create property listings with: title, price, address, city, state, bedrooms, bathrooms, sqft, property type, description, images | Must | ✓ |
| FR-PROP-002 | System shall support property types: Residential, Commercial, Industrial, Land | Must | ✓ |
| FR-PROP-003 | System shall support property statuses: Draft, Pending Approval, Published, Rejected | Must | ✓ |
| FR-PROP-004 | System shall display property details: gallery, amenities, nearby landmarks, agent info, floor plan indicator | Must | ✓ |
| FR-PROP-005 | Customer shall search properties by: text query, price range, bedrooms, property type, location, amenities | Must | ✓ |
| FR-PROP-006 | System shall support sort by: relevance, price (asc/desc), AI match score, newest | Must | ✓ |
| FR-PROP-007 | Customer shall save properties to favorites | Must | ✓ |
| FR-PROP-008 | Admin shall view all properties in a searchable, filterable table | Must | ✓ |
| FR-PROP-009 | Admin shall edit properties via multi-step editor (basic info, media, amenities, location, description) | Must | ✓ |
| FR-PROP-010 | Property shall reference an assigned agent (FK relationship) | Must | ✓ |
| FR-PROP-011 | Property shall store multiple images with ordering | Must | ✓ |
| FR-PROP-012 | Property shall store amenities as related records | Must | ✓ |
| FR-PROP-013 | Property shall store nearby landmarks (schools, parks, transit) with distance | Must | ✓ |
| FR-PROP-014 | Property shall store lat/lng for map display | Should | ✗ |
| FR-PROP-015 | System shall support property comparison (side-by-side, up to 4) | Could | ✗ |
| FR-PROP-016 | System shall support bulk property operations (publish, unpublish, assign, delete) | Could | ✗ |
| FR-PROP-017 | System shall support property import/export (CSV) | Could | ✗ |

### 5.3 AI-Powered Features

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-AI-001 | System shall accept natural language property search queries | Must | ✓ |
| FR-AI-002 | System shall use Google Gemini to extract structured filters (type, price range, beds, baths, location, amenities) from natural language | Must | ✓ |
| FR-AI-003 | System shall return matched properties ranked by AI relevance score | Must | ✓ |
| FR-AI-004 | System shall provide a conversational AI chatbot for property questions | Must | ✓ |
| FR-AI-005 | Chatbot shall have context of available properties for recommendations | Must | ✓ |
| FR-AI-006 | Chatbot shall display recommended properties inline in conversation | Should | ✓ |
| FR-AI-007 | System shall provide AI-powered mortgage/loan affordability analysis | Must | ✓ |
| FR-AI-008 | Loan analysis shall return: monthly EMI, principal/interest breakdown, affordability rating, summary, key insights, recommendations | Must | ✓ |
| FR-AI-009 | Admin shall configure AI: welcome message, auto-escalation threshold, FAQ items | Should | ✓ |
| FR-AI-010 | System shall gracefully degrade when Gemini API is unavailable | Must | ✓ |
| FR-AI-011 | System shall support AI-generated property descriptions | Could | ✗ |
| FR-AI-012 | System shall support AI-powered lead scoring | Could | ✗ |

### 5.4 Lead & CRM

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-CRM-001 | System shall capture leads from property page inquiry forms (name, email, phone, message) | Must | ✓ |
| FR-CRM-002 | System shall display leads in a list/pipeline view with status filtering | Must | ✓ |
| FR-CRM-003 | Lead shall have statuses: New, Qualified, Showing, Offer, Closed | Must | ✓ |
| FR-CRM-004 | Each lead shall store: name, email, phone, company, role, budget, preferred type, preferred location, match score, notes | Must | ✓ |
| FR-CRM-005 | Agent/Admin shall view lead detail with full profile and interaction history | Must | ✓ |
| FR-CRM-006 | Agent/Admin shall add leads manually via modal form | Must | ✓ |
| FR-CRM-007 | System shall store contacts with communication history | Must | ✓ |
| FR-CRM-008 | System shall notify agents when new leads are captured | Must | ✓ |
| FR-CRM-009 | System shall support lead assignment to agents | Should | ✗ |
| FR-CRM-010 | System shall support AI-powered lead scoring | Could | ✗ |

### 5.5 Tasks & Activities

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-TASK-001 | Agent/Admin shall create tasks with: title, client, property, due date, priority (High/Medium/Low), type (Call/Showing/Email/FollowUp) | Should | ✓ |
| FR-TASK-002 | Agent shall mark tasks as completed | Should | ✓ |
| FR-TASK-003 | System shall display tasks in a filterable list | Should | ✓ |

### 5.6 Scheduling & Tours

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-SCHED-001 | Customer shall request a property tour visit via modal form | Should | ✓ |
| FR-SCHED-002 | Tour request shall capture: date/time, contact info, property reference | Should | ✓ |
| FR-SCHED-003 | Agent shall view and manage scheduled tours | Should | ✗ |

### 5.7 Notifications

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-NOTIF-001 | System shall display in-app notifications via dropdown (bell icon) | Must | ✓ |
| FR-NOTIF-002 | Notifications shall have types: lead, property, tour, price, ai, system | Must | ✓ |
| FR-NOTIF-003 | Notifications shall have optional priority (high, medium, low) | Should | ✓ |
| FR-NOTIF-004 | User shall mark notifications as read | Must | ✓ |
| FR-NOTIF-005 | Admin shall configure notification rules (triggers, conditions, actions) | Should | ✓ |
| FR-NOTIF-006 | System shall notify agents of new leads automatically | Must | ✓ |

### 5.8 Admin Dashboard & Analytics

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-ADMIN-001 | Admin dashboard shall display KPI cards (total properties, leads, agents, revenue) | Must | ✓ |
| FR-ADMIN-002 | Admin dashboard shall show pipeline charts and recent activity | Should | ✓ |
| FR-ADMIN-003 | Admin shall access 9-tab sidebar: Dashboard, Properties, Leads/Clients, Agents, Users, AI Config, CMS, Reports, Notification Rules | Must | ✓ |
| FR-ADMIN-004 | Admin shall view analytics: charts, graphs, trend analysis | Should | ✓ |
| FR-ADMIN-005 | Admin shall generate and export reports | Should | ✗ |

### 5.9 Content Management (CMS)

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-CMS-001 | Admin shall create and edit static content pages | Should | ✓ |
| FR-CMS-002 | CMS shall support rich text editing | Should | ✓ |
| FR-CMS-003 | Admin shall publish/unpublish content pages | Should | ✓ |

### 5.10 Customer Dashboard

| ID | Requirement | Priority | MVP |
|----|------------|----------|-----|
| FR-CUST-001 | Customer dashboard shall display saved/favorite properties | Must | ✓ |
| FR-CUST-002 | Customer dashboard shall provide quick access to AI chat | Must | ✓ |
| FR-CUST-003 | Customer dashboard shall show notifications | Must | ✓ |
| FR-CUST-004 | Customer dashboard shall show search history | Should | ✗ |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| ID | Requirement | Target |
|----|------------|--------|
| NFR-PERF-001 | Average page load time | < 2 seconds |
| NFR-PERF-002 | API response time (CRUD operations) | < 500ms (p95) |
| NFR-PERF-003 | AI search response time | < 5 seconds (Gemini dependent) |
| NFR-PERF-004 | Concurrent users without degradation | 10+ (MVP), 100+ (post-MVP) |
| NFR-PERF-005 | Database query time (standard queries) | < 100ms |

### 6.2 Reliability & Availability

| ID | Requirement | Target |
|----|------------|--------|
| NFR-REL-001 | System uptime | 99.5%+ |
| NFR-REL-002 | Core API error rate | < 0.1% |
| NFR-REL-003 | Graceful degradation when AI API unavailable | Required |
| NFR-REL-004 | Data backup frequency | Daily |
| NFR-REL-005 | Recovery time objective (RTO) | < 4 hours |

### 6.3 Security

| ID | Requirement |
|----|------------|
| NFR-SEC-001 | All passwords hashed with bcrypt (min cost 12) |
| NFR-SEC-002 | JWT tokens signed with HS256, configurable expiry |
| NFR-SEC-003 | All API inputs validated via Pydantic schemas |
| NFR-SEC-004 | CORS restricted to configured allowed origins |
| NFR-SEC-005 | SQL injection prevention via parameterized queries (SQLAlchemy ORM) |
| NFR-SEC-006 | XSS prevention via React's default output escaping |
| NFR-SEC-007 | HTTPS required for production deployment |
| NFR-SEC-008 | Sensitive config via environment variables, never in code |
| NFR-SEC-009 | No critical vulnerabilities in OWASP ZAP scan |
| NFR-SEC-010 | Soft-delete for data retention compliance |

### 6.4 Scalability

| ID | Requirement |
|----|------------|
| NFR-SCALE-001 | Stateless backend (horizontally scalable behind load balancer) |
| NFR-SCALE-002 | Database connection pooling via SQLAlchemy |
| NFR-SCALE-003 | Containerized deployment for elastic scaling |

### 6.5 Maintainability

| ID | Requirement |
|----|------------|
| NFR-MAINT-001 | Layered architecture (API → Service → Repository → Model) |
| NFR-MAINT-002 | TypeScript strict mode for frontend |
| NFR-MAINT-003 | Database migrations via Alembic (version-controlled) |
| NFR-MAINT-004 | > 80% unit test coverage on core business logic |
| NFR-MAINT-005 | Centralized configuration management |

### 6.6 Usability

| ID | Requirement |
|----|------------|
| NFR-UX-001 | Responsive design: desktop, tablet, mobile breakpoints |
| NFR-UX-002 | Dark/light mode support |
| NFR-UX-003 | Loading states for all async operations (skeleton loaders, spinners) |
| NFR-UX-004 | Empty states with guidance for first-time use |
| NFR-UX-005 | Error boundaries with user-friendly error messages |
| NFR-UX-006 | Keyboard navigation support |
| NFR-UX-007 | WCAG 2.1 AA target compliance |

---

## 7. Data Requirements

### 7.1 Entity Model

```
┌──────────┐     ┌──────────────┐     ┌──────────────────┐
│  users   │     │   agents     │     │   properties     │
├──────────┤     ├──────────────┤     ├──────────────────┤
│ id (PK)  │     │ id (PK)      │◄───┐│ id (PK)          │
│ email    │     │ name         │    ││ title            │
│ password │     │ email        │    ││ price            │
│ is_active│     │ phone        │    ││ address/city/    │
│ role     │     │ profile_image│    ││   state          │
│ created  │     │ is_active    │    ││ beds/baths/sqft  │
│ updated  │     │ created      │    ││ property_type    │
│ deleted  │     │ updated      │    ││ status           │
└──────────┘     │ deleted      │    ││ description      │
                 └──────────────┘    ││ agent_id (FK) ───┘
                                     │├──────────────────┤
                 ┌───────────────┐   ││ featured         │
                 │property_images│   ││ match_score      │
                 ├───────────────┤   ││ image            │
                 │ id (PK)       │   ││ floor_plan_avail │
                 │ property_id───┼───┤│ lat/lng          │
                 │ url           │   ││ created/updated  │
                 │ order         │   │└──────────────────┘
                 └───────────────┘   │
                                     │┌────────────────────┐
                 ┌───────────────┐   ││ property_amenities │
                 │nearby_landmarks│  │├────────────────────┤
                 ├───────────────┤   ││ id (PK)            │
                 │ id (PK)       │   ││ property_id (FK) ──┤
                 │ property_id───┼───┤│ name               │
                 │ category      │   ││ category           │
                 │ name          │   │└────────────────────┘
                 │ distance      │   │
                 └───────────────┘   │┌──────────────┐
                                     ││    leads      │
                                     │├──────────────┤
                                     ││ id (PK)      │ (Phase 8)
                                     ││ name/email/  │
                                     ││   phone      │
                                     ││ status       │
                                     ││ budget       │
                                     ││ pref_type    │
                                     ││ pref_location│
                                     ││ match_score  │
                                     ││ agent_id(FK) │
                                     │└──────────────┘
                                     │
                                     │┌──────────────┐
                                      │   favorites   │
                                      ├──────────────┤
                                      │ user_id (FK) │ (Phase 5)
                                      │ property_id  │
                                      └──────────────┘
```

### 7.2 Core Data Types

| Entity | Key Fields | Source |
|--------|-----------|--------|
| Property | title, price, price_display, estimated_monthly, address, city, state, location_tag, bedrooms, bathrooms, sqft, sqft_display, image, images[], match_score, featured, property_type, description, floor_plan_available, agent (FK), lat, lng, amenities[], nearby_landmarks | `src/types.ts` → `Property` |
| Agent | name, title, rating, reviews_count, phone, email, avatar | `src/types.ts` → `Agent` |
| Lead | name, email, phone, company, role, status, budget_display, preferred_type, preferred_location, match_score, avatar, notes, created_at | `src/types.ts` → `Lead` |
| User | email, password_hash, is_active, role, name, avatar | `src/types.ts` → `User` |
| Task | title, client_name, property_title, due_date, priority, completed, type | `src/types.ts` → `CRMTask` |
| Notification | title, message, timestamp, read, type, priority, target_tab, property_id | `src/types.ts` → `AppNotification` |
| Filter State | property_types[], price_min, price_max, bedrooms, location, amenities[], search_query, sort_by | `src/types.ts` → `FilterState` |
| Chat Message | sender (user/ai), text, timestamp, recommended_properties[] | `src/types.ts` → `ChatMessage` |
| Loan Analysis | monthly_emi, principal_monthly, interest_monthly, affordability_rating, summary, key_insights[], recommendations[] | `src/types.ts` → `AILoanAnalysis` |
| AI Config | welcome_message, auto_escalation_threshold, escalate_on_explicit_request, faqs[] | `src/types.ts` → `AIConfig` |

### 7.3 Data Retention

| Data | Retention |
|------|----------|
| User accounts | Soft-deleted, retained 90 days then purged |
| Property listings | Retained indefinitely (archived on removal) |
| Leads | Retained indefinitely for CRM history |
| Chat history | 12 months rolling |
| Audit logs | 24 months minimum |

---

## 8. External Interfaces

### 8.1 API Design

**Base URL:** `/api/v1`
**Format:** JSON over HTTPS
**Auth:** Bearer token (JWT) in `Authorization` header

#### Endpoints (MVP)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | No | Create new user account |
| POST | `/auth/token` | No | Login, returns JWT |
| POST | `/auth/refresh` | Yes | Refresh access token |
| GET | `/properties` | Optional | List properties (with filters, pagination) |
| POST | `/properties` | Agent+ | Create property |
| GET | `/properties/{id}` | Optional | Get property details |
| PUT | `/properties/{id}` | Agent+ (owner) | Update property |
| DELETE | `/properties/{id}` | Agent+ (owner) | Soft-delete property |
| GET | `/agents` | Admin | List agents |
| POST | `/agents` | Admin | Create agent |
| GET | `/agents/{id}` | Auth | Get agent details |
| PUT | `/agents/{id}` | Admin | Update agent |
| GET | `/property-amenities` | Auth | List amenities |
| POST | `/property-amenities` | Agent+ | Create amenity |
| GET | `/nearby-landmarks` | Auth | List landmarks |
| POST | `/nearby-landmarks` | Agent+ | Create landmark |
| GET | `/property-images` | Auth | List images |
| POST | `/property-images` | Agent+ | Upload/create image record |
| POST | `/search` | Auth | AI natural language search |
| POST | `/chat` | Auth | AI chatbot message |
| POST | `/loan-analysis` | Auth | AI loan analysis |
| GET | `/leads` | Agent+ | List leads |
| POST | `/leads` | Agent+/Customer | Create lead (inquiry) |
| GET | `/leads/{id}` | Agent+ | Get lead details |
| PUT | `/leads/{id}` | Agent+ | Update lead |
| GET | `/users` | Admin | List users |
| PUT | `/users/{id}` | Admin | Update user |
| GET | `/favorites` | Auth | List saved properties |
| POST | `/favorites` | Auth | Save property |
| DELETE | `/favorites/{property_id}` | Auth | Remove saved property |

### 8.2 Third-Party Integrations

| Service | Usage | Phase |
|---------|-------|-------|
| Google Gemini API | NLP search, chatbot, loan analysis | MVP |
| Google Maps (future) | Property location display, geocoding | Post-MVP |
| SendGrid/SES (future) | Email notifications, marketing | Post-MVP |
| Stripe (future) | Payment processing | Post-MVP |

---

## 9. UI/UX Requirements

### 9.1 Design Reference

The complete UI design exists as a functional React prototype in `/src`. All production screens must match the visual design, interaction patterns, and component structure of this prototype.

### 9.2 Screen Inventory

| Screen | Route | Roles | Status in `/src` |
|--------|-------|-------|-----------------|
| Landing / Home | `/` | All | ✓ HeroSearch + PropertyGrid |
| Login | `/login` | Guest | ✓ LoginPage |
| Customer Dashboard | `/customer/dashboard` | Customer | ✓ CustomerDashboardView |
| Property Search | `/properties` | All | ✓ PropertyFilters + PropertyGrid |
| Property Details | `/properties/[id]` | All | ✓ PropertyDetails |
| Admin Dashboard | `/admin/dashboard` | Admin+ | ✓ AdminDashboard |
| Admin Properties | `/admin/properties` | Admin+ | ✓ AdminPropertiesView |
| Property Editor | `/admin/properties/[id]/edit` | Admin+ | ✓ AdminPropertyEditor |
| Leads / Clients | `/admin/leads` | Admin+ | ✓ ClientsView |
| Lead Detail | `/admin/leads/[id]` | Admin+ | ✓ AdminLeadDetailView |
| Agents | `/admin/agents` | Admin+ | ✓ AdminAgentsView |
| Users | `/admin/users` | Admin+ | ✓ AdminUsersView |
| AI Config | `/admin/ai-config` | Admin+ | ✓ AdminAIConfigView |
| CMS | `/admin/cms` | Admin+ | ✓ AdminCMSView |
| Reports | `/admin/reports` | Admin+ | ✓ AdminReportsView |
| Notification Rules | `/admin/notifications` | Admin+ | ✓ AdminNotificationRulesView |
| Analytics | `/admin/analytics` | Admin+ | ✓ AnalyticsView |
| Tasks | `/admin/tasks` | Admin+ | ✓ TasksView |

### 9.3 Modal/Overlay Components

| Component | Trigger | Status in `/src` |
|-----------|---------|-----------------|
| AI Chatbot | Floating chat button | ✓ AIChatbot |
| Add Lead | Button in leads view | ✓ AddLeadModal |
| Schedule Visit | Button in property details | ✓ ScheduleVisitModal |
| Loan Analysis | Button in property details | ✓ AILoanAnalysisModal |
| Notifications | Bell icon in header | ✓ NotificationsDropdown |

### 9.4 UI Component Library

All reusable primitives are designed in `/src/components/ui/`:

| Component | Variants/Features |
|-----------|------------------|
| Button | Primary, secondary, destructive |
| Card | Property cards, metric cards, profile cards |
| Input | Text, email, number, date, select |
| Form | Layouts, validation, submission |
| Modal | Header/body/footer overlay dialogs |
| Table | Sortable, filterable, paginated |
| Loader | Spinner, skeleton loader |
| States | Loading, error, empty, success |
| Navigation | Sidebar menus, breadcrumbs, dropdowns |

---

## 10. Constraints & Assumptions

### 10.1 Constraints

| ID | Constraint |
|----|-----------|
| CON-001 | MVP must be achievable with the defined technology stack |
| CON-002 | AI features depend on Google Gemini API availability and pricing |
| CON-003 | Initial deployment targets Docker Compose (not Kubernetes) |
| CON-004 | No native mobile apps in MVP |
| CON-005 | English language only for MVP |
| CON-006 | Single-tenant architecture for MVP |

### 10.2 Assumptions

| ID | Assumption |
|----|-----------|
| ASM-001 | Users have modern web browsers with JavaScript enabled |
| ASM-002 | Google Gemini API remains available at acceptable cost |
| ASM-003 | PostgreSQL is sufficient for MVP data volumes |
| ASM-004 | The `/src` prototype accurately represents the desired UX |
| ASM-005 | Development team has Python and TypeScript/React expertise |
| ASM-006 | No regulatory compliance beyond basic data privacy (GDPR-light) |

---

## 11. Acceptance Criteria

### 11.1 Core User Flows (must pass for MVP release)

| Flow | Steps | Expected Outcome |
|------|-------|-----------------|
| Agent creates listing | Login → Properties → New → Fill form → Publish | Property visible in search |
| Buyer searches (text) | Home → Enter filters → Search | Filtered results displayed |
| Buyer searches (NLP) | Home → Type natural language → Search | AI extracts filters, returns ranked results |
| Buyer views details | Search results → Click property | Full details page with gallery, amenities, agent |
| Buyer submits inquiry | Property details → Inquiry form → Submit | Lead created, agent notified |
| Buyer uses AI chat | Click chat icon → Ask question | AI responds with property context |
| Buyer runs loan analysis | Property details → Loan analysis → Enter income | EMI, affordability rating, recommendations displayed |
| Agent manages leads | Admin → Leads → View list → Click lead | Lead detail with status management |
| Admin manages users | Admin → Users → Create/edit/deactivate | User changes persisted |

### 11.2 Non-Functional Acceptance

| Criterion | Pass Condition |
|-----------|---------------|
| Page load | < 2s average across core pages |
| API reliability | < 0.1% error rate on core endpoints |
| Security | No critical findings in OWASP ZAP scan |
| Test coverage | > 80% on backend business logic |
| Responsive | All screens functional at 320px, 768px, 1024px, 1440px widths |

---

## 12. Glossary

| Term | Definition |
|------|-----------|
| Property | A real estate listing (house, apartment, land, commercial space) |
| Lead | A prospective buyer/renter who has expressed interest |
| Agent | A real estate professional who manages properties and works with clients |
| Pipeline | Visual workflow representing lead progression through stages |
| NLP | Natural Language Processing — converting human language to structured data |
| Gemini | Google's large language model used for AI features |
| Amenity | A feature or facility of a property (pool, gym, parking, etc.) |
| Landmark | A nearby point of interest (school, park, transit station) |
| Match Score | AI-computed relevance score for property-to-query or lead-to-agent fit |
| EMI | Equated Monthly Installment — monthly mortgage payment |
| Soft Delete | Marking a record as deleted (via `deleted_at` timestamp) without removing from database |

---

## Appendix A: Reference Documents

| Document | Location |
|----------|----------|
| Requirements & Proposal (SOT) | `docs/REQUIREMENTS_AND_PROPOSAL.md` |
| Project Overview | `docs/phase-0/01_PROJECT_OVERVIEW.md` |
| Stakeholder Analysis | `docs/phase-0/02_STAKEHOLDER_ANALYSIS.md` |
| UI Screen Inventory | `docs/phase-0/03_UI_SCREEN_INVENTORY.md` |
| Route Map | `docs/phase-0/04_ROUTE_MAP.md` |
| Navigation Flow | `docs/phase-0/05_NAVIGATION_FLOW.md` |
| User Role Matrix | `docs/phase-0/06_USER_ROLE_MATRIX.md` |
| Feature Inventory | `docs/phase-0/07_FEATURE_INVENTORY.md` |
| MVP Scope | `docs/phase-0/08_MVP_SCOPE.md` |
| Future Scope | `docs/phase-0/09_FUTURE_SCOPE.md` |
| Dependency Map | `docs/phase-0/10_DEPENDENCY_MAP.md` |
| Risk Register | `docs/phase-0/11_RISK_REGISTER.md` |
| Project Glossary | `docs/phase-0/12_PROJECT_GLOSSARY.md` |
| UI Prototype | `/src` (React + Vite + Express) |
| TypeScript Interfaces | `src/types.ts` |
