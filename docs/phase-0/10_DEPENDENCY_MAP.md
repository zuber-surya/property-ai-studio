# Property AI Studio - Dependency Map

## Overview
This document outlines the internal and external dependencies for the Property AI Studio platform. Understanding these dependencies is crucial for risk assessment, deployment planning, and maintenance considerations.

## Internal Dependencies
### Core Module Dependencies
```
Authentication Service
  ↓
User Management → Property Management ← Lead Management → CRM Core
  ↓              ↓                ↓                 ↓
Notification System    AI Services      Transaction Engine   Analytics Engine
  ↓              ↓                ↓                 ↓
Admin Dashboard ← Marketing Tools ← Collaboration Hub ← Reporting Engine
  ↓                                    ↓                 ↓
System Settings                       Payment Processing  Data Export/Import
  ↓                                    ↓                 ↓
Audit Log                             Compliance Engine   Backup & Recovery
```

### Detailed Dependency Matrix
```
                            Auth  User  Prop  Lead  CRM   Notif  AI    Txn   Mktg  Collab  Report  Admin   Pay   SysSet  AudL   Comp  BkUp
Authentication (Auth)       -     X     -     -     -     -      -     -     -     -       -       -     -     -       -    -     -
User Management (User)      X     -     -     X     X     X      -     -     -     X       -       X     -     X       X    X     X
Property Management (Prop)  -     -     -     X     X     X      X     X     -     -       X       -     -     -       X    -     -
Lead Management (Lead)      -     X     X     -     X     X      X     -     -     -       X       -     -     -       X    -     -
CRM Core (CRM)              -     X     X     X     -     X      X     X     X     X       X       X     -     -       X    X     -
Notification System (Notif) -     X     X     X     X     -      X     X     X     X       X       X     X     X       X    X     X
AI Services (AI)            -     -     X     X     X     X      -     X     -     -       X       -     -     -       X    X    -     -
Transaction Engine (Txn)    -     -     X     -     X     X      X     -     X     X       X       X     X     X       X    X     -
Marketing (Mktg)            -     -     -     -     X     X      -     X     -     X       X       X     X     X       X    X     -
Collaboration Hub (Collab)  -     X     -     -     X     X      -     X     X     -       X       X     X     X       X    X     -
Reporting Engine (Report)   -     X     X     X     X     X      X     X     X     X       X       X     X     X       X    X     X
Admin Console (Admin)       -     X     -     -     X     X      -     X     X     X       X       -     X     X       X    X     X
Payment Processing (Pay)    -     -     -     -     X     X      -     X     -     -       X       X     -     X       X    X     -
System Settings (SysSet)    -     X     -     -     X     X      -     X     X     X       X       X     X     -       X    X     X
Audit Log (AudL)            -     X     -     -     X     X      -     X     X     X       X       X     X     X       -    X     -
Compliance Engine (Comp)    -     X     -     -     X     X      -     X     X     X       X       X     X     X       X    -     -
Backup & Recovery (BkUp)    -     X     -     -     X     X      -     X     X     X       X       X     X     X       X    X     -
Legend:
X = Direct dependency
- = No direct dependency
```

### Dependency Notes
1. **Authentication Service** is foundational - nearly all user-facing features depend on it for identity and access control.
2. **User Management** depends on Authentication for login/logout and feeds into nearly every other module for ownership, attribution, and permissions.
3. **Property Management** is central to the real estate domain - many features (AI, Notification, Transaction, Reporting) either consume property data or enhance property-related workflows.
4. **Lead Management** bridges property inquiries and CRM - it depends on Property (for source) and User (for assignment) and feeds CRM and Notification systems.
5. **CRM Core** has extensive dependencies as it integrates property, lead, user, and interaction data to provide relationship intelligence.
6. **Notification System** acts as a cross-cutting concern - most modules generate events that notifications consume and distribute.
7. **AI Services** primarily consume data from Property, Lead, CRM, and User modules to provide intelligent features.
8. **Transaction Engine** depends on Property (what's being transacted), CRM (parties involved), and often AI (for valuation/risk assessment).
9. **Marketing** depends heavily on CRM (for audience segmentation) and Property (for content to promote).
10. **Collaboration Hub** depends on User (for identities), CRM (for context), and Notification (for alerts).
11. **Reporting Engine** has the broadest dependencies as it needs to consume data from virtually all operational modules.
12. **Admin Console** depends on User (for management), Notification (for alerts), and most other modules for configuration and oversight.
13. **Payment Processing** depends on CRM (for customers), Transaction (for amounts due), and Notification (for payment status updates).
14. **System Settings** is consulted by nearly all modules for feature flags, integration configurations, and behavioral toggles.
15. **Audit Log** is written to by nearly all modules for compliance and debugging.
16. **Compliance Engine** consumes from Audit Log and may influence User Management and System Settings for policy enforcement.
17. **Backup & Recovery** is a system-level concern that protects data from all modules.

## External Dependencies
### Third-Party Services & APIs
| Dependency | Purpose | Integration Point | Criticality | Fallback/Mitigation |
|------------|---------|-------------------|-------------|---------------------|
| Google Gemini API | Natural language processing, text generation | AI Services (search, chatbot, description generation) | High | Alternative LLMs (OpenAI, Anthropic), template-based fallbacks |
| PostgreSQL Database | Primary data storage | All persistent modules | High | Database replication, read replicas, managed service (AWS RDS, GCP Cloud SQL) |
| Redis | Caching, session storage, pub/sub | Authentication (sessions), Search (caching), general performance | Medium | In-memory maps, database-based caching with performance impact |
| AWS S3 / Cloud Storage | File storage (property images, documents) | Property Management (media), Transaction (documents), CMS (assets) | High | Local file storage (dev), alternative cloud providers (Azure Blob, GCP Storage) |
| Email Service (SendGrid, SES, Mailgun) | Transactional & marketing emails | Notification System, Marketing, Transaction | High | SMTP fallback, queuing for delayed delivery |
| SMS Service (Twilio, Vonage) | SMS notifications, 2FA | Notification System (2FA, alerts), Authentication (2FA) | Medium | Email fallback for non-critical notifications, limited 2FA options |
| Payment Processor (Stripe, PayPal) | Payment processing | Payment Processing module | High | Multiple processor support, manual payment tracking fallback |
| Mapping Service (Google Maps, Mapbox) | Geolocation, maps, distance calculation | Property Management (search, details), Lead Management (service area) | Medium | OpenStreetMap fallback, basic distance calculations |
| E-signature Service (DocuSign, Adobe Sign) | Electronic signatures | Transaction Engine (document signing) | Medium | Basic PDF signature upload/download, manual process |
| Cloud Monitoring (Datadog, New Relic, CloudWatch) | Performance monitoring, alerting | System health, DevOps | Low | Basic logging, custom metrics endpoint |
| Error Tracking (Sentry, Rollbar) | Exception tracking | All modules | Low | Enhanced logging with alerting |
| CDN (CloudFront, Cloudflare) | Content delivery | Static assets, user uploads | Medium | Direct serving from application servers with caching |
| Social Media APIs (Facebook, Twitter, Instagram, LinkedIn) | Social sharing, analytics | Marketing module | Low | Basic share URLs without tracking, manual sharing |
| Calendar APIs (Google Calendar, Outlook) | Appointment scheduling | CRM (appointment scheduling) | Medium | Basic calendar view without sync, manual scheduling |
| Video Conferencing (Zoom, Teams) | Virtual meetings | Collaboration module | Low | Link sharing, phone call fallback |
| Identity Providers (Auth0, Okta, Azure AD) | Enterprise SSO, social login | Authentication module | Low | Standard email/password only, manual user import |
| Geocoding Service (Google Geocoding, HERE) | Address to coordinates conversion | Property Management (search, listing) | Medium | Basic address matching, limited geocoding |
| Validation Service (Address validation, email validation) | Data quality improvement | Property Management (listing), Lead Management (capture) | Low | Basic format validation, manual verification |
| Market Data API (Zillow, Redfin, Realtor.com) | Comparable property data, market trends | AI Services (valuation, analysis) | Medium | Manual data entry, user-provided comparables |
| Weather API | Weather information for properties | Property Details (optional enhancement) | Low | Static climate data, omission |
| School Data API | School ratings and information | Property Details (family-focused) | Low | Manual entry, omission |
| Crime Data API | Safety information for neighborhoods | Property Details (safety-conscious buyers) | Low | General safety tips, omission |
| Transportation API | Transit times, walk scores | Property Details (location-focused) | Low | Basic distance calculations, omission |
| Construction Permits API | Recent permits, renovation history | Property Details (investment-focused) | Low | Manual research, omission |
| MLS/IDX Feed | Property listing data from brokers | Property Management (import) | Low | Manual entry, CSV import, partnership development |
| Document Storage (AWS S3, Azure Blob) | Long-term document archiving | Transaction Engine, CMS | High | Database storage for small files, alternative cloud |
| Search Engine (Elasticsearch, Algolia, MeiliSearch) | Advanced full-text search | Property Search (beyond basic DB search) | Medium | PostgreSQL full-text search, simpler database search |
| Machine Learning Platform (TensorFlow Serving, Sagemaker) | Custom model hosting | Advanced AI features (valuation, recommendation) | Low | API-based AI services, simpler rule-based systems |
| Blockchain/Ethereum | Smart contracts, decentralized identity | Future features (optional) | Low | Traditional databases and services |
| Biometric Authentication (Face ID, Touch ID) | Convenient login | Mobile clients (future) | Low | Standard password/pin fallback |
| Push Notification Service (Firebase, APNs) | Mobile push notifications | Mobile clients (future) | Low | In-app notifications, email fallback |
| Localization Service (Translation management) | Multi-language support | All UI text | Low | Community translations, professional translation services |
| Tax Calculation API (Avalara, TaxJar) | Automated tax calculations | Payment Processing (future) | Low | Manual tax entry, fixed rates |
| Accounting Software (QuickBooks, Xero) | Financial synchronization | Payment Processing (future) | Low | Manual entry, CSV import/export |
| ERP Systems (SAP, Oracle) | Enterprise integration | Administration (future) | Low | Middleware, custom adapters |
| Legal Research Service | Regulation updates, compliance checking | Compliance Engine (future) | Low | Manual monitoring, legal counsel |
```

### Dependency Criticality Levels
```
Critical (Cannot function without):
- Authentication Service
- PostgreSQL Database
- Google Gemini API (for core AI differentiation)
- Email Service (for essential notifications)
- Password hashing library (bcrypt/scrypt)
- JWT library (for token management)

High (Significant degradation without):
- Redis (performance/caching)
- File Storage (S3-compatible)
- SMS Service (2FA and urgent notifications)
- Payment Processor (for any monetization)
- Mapping Service (location-based features)
- E-signature Service (document signing)

Medium (Noticeable impact but workable):
- Social Media APIs
- Calendar APIs
- Video Conferencing
- Identity Providers (SSO)
- Geocoding Service
- Validation Services
- Market Data API
- Search Engine (beyond basic)
- ML Platform (advanced AI)
- Monitoring Services
- Error Tracking
- CDN
- Localization Service

Low (Nice-to-have or future):
- Weather API
- School Data API
- Crime Data API
- Transportation API
- Construction Permits API
- MLS/IDX Feed
- Blockchain
- Biometric Auth
- Push Notification Service (until mobile)
- Tax Calculation API
- Accounting Software
- ERP Systems
- Legal Research Service
```

## Data Flow Dependencies
```
User Action → Frontend → API Gateway → Service Layer → Dependencies → Database → Service Layer → API Gateway → Frontend → User
                        ↑                                                ↓
                        └────────────────────── External Services ──────────────────────┘
```

### Specific Data Flow Examples
1. **Property Search with AI**
   - User enters natural language query
   - Frontend sends to `/api/search`
   - Search Service calls Google Gemini API
   - Gemini returns structured filters
   - Search Service queries PostgreSQL with filters
   - Results returned to frontend for display

2. **Lead Capture from Property Page**
   - User submits inquiry form on property details
   - Frontend sends to `/api/leads`
   - Lead Service validates and stores lead in PostgreSQL
   - Lead Service publishes "new_lead" event
   - Notification Service consumes event and creates in-app notification
   - Notification Service may trigger email/SMS via external services
   - Lead Service may call AI Services for lead scoring

3. **Property Listing Creation**
   - Agent fills property form and submits
   - Frontend sends to `/api/properties`
   - Property Service validates and stores property + media references
   - Media files uploaded to external storage (S3)
   - Property Service creates search index entry
   - Property Service publishes "property_created" event
   - Notification Service alerts relevant users (admins, assigned agents)
   - AI Services may analyze description for enhancement suggestions
   - Marketing may pick up new property for automated social sharing

4. **Transaction Document Signing**
   - Agent initiates document signing for transaction
   - Frontend sends to `/api/transactions/{id}/documents/sign`
   - Transaction Service prepares document package
   - Transaction Service calls E-signature Service API
   - E-signature Service handles signer authentication and signing
   - Signed documents returned and stored in storage
   - Transaction Service updates transaction status
   - Notification Service alerts parties of completion
   - Audit Log records signing event for compliance

5. **Report Generation**
   - User configures report in Reporting Engine
   - Reporting Service queries multiple services (Property, Lead, CRM, Txn, Pay)
   - Data aggregated and transformed per report specification
   - Report rendered (PDF, CSV, Excel)
   - Report stored temporarily or emailed via Email Service
   - Notification Service informs user when report ready
   - Audit Log records report generation and distribution

## Deployment Dependencies
```
Infrastructure Layer
  ↓
Container Orchestration (Docker Compose / Kubernetes)
  ↓
Service Dependencies:
  - Backend API (FastAPI)
  - Frontend (Next.js)
  - Database (PostgreSQL)
  - Cache (Redis)
  - Storage (S3-compatible)
  - Search Engine (optional)
  - Message Queue (optional, for async tasks)
  ↓
External Service Dependencies (via network calls)
  - Email Service
  - SMS Service
  - Payment Processor
  - Mapping Service
  - AI API (Google Gemini)
  - E-signature Service
  - Monitoring Services
  - etc.
```

### Deployment Prerequisites
1. **Infrastructure**
   - Container runtime (Docker)
   - Orchestration platform (Docker Compose for dev/staging, Kubernetes for prod)
   - Load balancer/reverse proxy (NGINX, Traefik)
   - SSL certificate provisioning (Let's Encrypt or commercial)
   - Persistent storage volumes for database and file storage
   - Backup storage solution (AWS S3, GCS, or compatible)

2. **Configuration**
   - Environment variables for all external service credentials
   - Database connection strings and pool settings
   - Redis connection configuration
   - Storage bucket/endpoint configurations
   - Third-party API keys and endpoints
   - Feature flags and service toggles
   - Email/SMS provider configurations
   - Payment processor webhook secrets
   - Monitoring service endpoints and tokens

3. **Pre-deployment Checks**
   - Database schema migrations executed
   - Static assets built and optimized
   - Container images built and scanned for vulnerabilities
   - Health check endpoints defined and functioning
   - Secret management configured (Vault, AWS Secrets Manager, or encrypted config)
   - Resource limits and requests set appropriately
   - Network policies and security groups configured
   - Logging aggregation configured (ELK stack, Fluentd, etc.)
   - Backup and disaster recovery procedures tested
   - Smoke tests executed in staging environment

## Risk Dependencies (What happens if X fails)
```
If Authentication Service fails:
  - All user-facing features inaccessible
  - Mitigation: Implement circuit breaker, fallback to maintenance mode with clear messaging

If PostgreSQL Database fails:
  - All data persistence lost
  - Mitigation: Database replication, automated failover, regular backups, point-in-time recovery

If Google Gemini API fails:
  - AI-powered search and chatbot degraded to basic/fallback versions
  - Mitigation: Cache common responses, implement rule-based fallbacks, alternative API providers

If Email Service fails:
  - Critical notifications delayed or lost
  - Mitigation: Queue implementation with retry logic, alternative providers, in-app notification emphasis

If SMS Service fails:
  - 2FA and urgent notifications impacted
  - Mitigation: Email fallback for 2FA, prioritize critical notifications, alternative SMS providers

If File Storage fails:
  - Unable to upload/view property images or documents
  - Mitigation: Multiple storage regions, read-only fallback for existing files, clear error messaging

If Redis Cache fails:
  - Increased database load, slower response times
  - Mitigation: Database-level caching, optimize queries, graceful degradation to no-cache mode

If Payment Processor fails:
  - Unable to process payments for premium features
  - Mitigation: Queue payments for retry, alternative processors, manual processing workflow

If Mapping Service fails:
  - Location-based search and maps degraded
  - Mitigation: Static map images, distance calculations without maps, address-based search fallback

If E-signature Service fails:
  - Document signing workflow disrupted
  - Mitigation: Manual upload/download of documents for signing, alternative e-signature providers

If Monitoring Services fail:
  - Reduced visibility into system health and performance
  - Mitigation: Enhanced internal logging, alerting on logging anomalies, basic health endpoints

If CDN fails:
  - Increased load on origin servers, slower asset delivery
  - Mitigation: Origin server optimization, multiple CDN providers, fallback to direct serving

If Identity Provider fails (SSO):
  - Enterprise users unable to log in via SSO
  - Mitigation: Fallback to standard email/password, support for multiple SSO providers, user self-service password reset
```

## Version Dependencies
```
Critical Version Constraints:
- Node.js: >=18.0.0 (for Next.js 15)
- Python: >=3.13.0 (for latest FastAPI and async features)
- PostgreSQL: >=15.0 (for JSONB performance and features)
- Redis: >=7.0 (for improved performance and features)
- Next.js: >=15.0.0 (for App Router and latest React 18/19 features)
- React: >=19.0.0 (for concurrent features and improved rendering)
- TypeScript: >=5.0.0 (for latest type system features)
- FastAPI: >=0.110.0 (for latest async and validation features)
- SQLAlchemy: >=2.0.0 (for 2.0 core implementation)
- Pydantic: >=2.0.0 (for validation improvements)
- Google Gemini API: Latest version (via @google/genai package)
- Docker: >=24.0.0 (for latest features and security)
- Docker Compose: >=2.20.0 (for latest features)

Recommended Versions for Stability:
- Node.js: 20.x LTS
- Python: 3.12.x (until 3.13 stabilizes widely)
- PostgreSQL: 15.x
- Redis: 7.x
- Next.js: 15.x LTS
- React: 18.x (if 19.x has adoption issues)
- TypeScript: 5.x
- FastAPI: 0.109.x (stable)
- SQLAlchemy: 2.0.x
- Pydantic: 2.x
- @google/genai: Latest compatible
```

## Dependency Management Strategy
```
Internal Dependencies:
- Loose coupling through well-defined interfaces and events
- Dependency injection where appropriate for testability
- Shared kernel for common utilities and constants
- Anti-corruption layers for third-party integrations
- Event-driven architecture for loose coupling between modules
- Domain-driven design to maintain clear bounded contexts

External Dependencies:
- Abstract third-party services behind internal interfaces
- Implement circuit breaker pattern (e.g., using resilience4j patterns)
- Use bulkheads to isolate external service failures
- Implement retry logic with exponential backoff and jitter
- Provide fallback implementations for degraded functionality
- Monitor external service health and latency
- Version pinning for critical dependencies with regular update schedule
- Vulnerability scanning for all dependencies
- License compliance checking
- Dependency update automation with manual approval for major versions
```

## Dependency Monitoring and Observability
```
Metrics to Track:
- Internal service call latency and error rates
- External API call latency, error rates, and quota usage
- Database connection pool usage and query performance
- Redis memory usage and hit/miss ratios
- Storage utilization and request rates
- Message queue depths and processing times
- Third-party service health status (via health checks or status pages)
- Dependency version compliance and security vulnerabilities

Logging:
- Log all external service calls with request/response metadata (sanitized)
- Log dependency failures with context for troubleshooting
- Log fallback activations for impact assessment
- Correlate logs across services for distributed tracing
- Use structured logging (JSON) for easier parsing and analysis

Tracing:
- Implement distributed tracing (OpenTelemetry, Jaeger) for cross-service requests
- Trace external API calls to understand performance impact
- Trace database queries for optimization opportunities
- Trace cache hits/misses for optimization insights

Alerting:
- Alert on external service downtime or degradation
- Alert on database performance issues (slow queries, connection exhaustion)
- Alert on caching degradation (low hit rates)
- Alert on storage capacity thresholds
- Alert on dependency version vulnerabilities
- Alert on licensing compliance issues

Testing:
- Contract testing for external service integrations
- Chaos engineering for dependency failure scenarios
- Dependency confusion testing
- Regular penetration testing assessing dependency attack surfaces
- Load testing with dependency simulation
```

## Conclusion
This dependency map provides a comprehensive view of the Property AI Studio platform's internal architecture and external integrations. Understanding these dependencies enables:

1. **Risk Assessment**: Identifying single points of failure and cascade failure possibilities
2. **Deployment Planning**: Ensuring all required services are available and properly configured
3. **Development Planning**: Understanding what needs to be mocked or stubbed during development
4. **Performance Optimization**: Identifying bottlenecks in service chains
5. **Security Planning**: Identifying potential attack surfaces through dependencies
6. **Cost Management**: Understanding third-party service usage and associated costs
7. **Technology Decisions**: Informing choices about building vs buying capabilities
8. **Incident Response**: Providing runbooks for dependency-related outages
9. **Vendor Management**: Supporting SLA negotiations and alternative evaluation
10. **Architecture Evolution**: Guiding refactoring efforts to reduce harmful dependencies

Regular review and updating of this dependency map is recommended as the platform evolves, particularly when:
- Adding major new features
- Changing third-party service providers
- Adopting new architectural patterns
- Experiencing significant scale changes
- Undergoing major technology upgrades
- Responding to security incidents or performance issues
```

## Appendix: Dependency Tokens for Architecture Diagrams
```
For use in architecture documentation:
[AUTH] Authentication Service
[USER] User Management
[PROP] Property Management
[LEAD] Lead Management
[CRM] CRM Core
[NOTIF] Notification System
[AI] AI Services
[TXN] Transaction Engine
[MKTG] Marketing
[COLLAB] Collaboration Hub
[REPORT] Reporting Engine
[ADMIN] Admin Console
[PAY] Payment Processing
[SYSSET] System Settings
[AUDL] Audit Log
[COMP] Compliance Engine
[BKUP] Backup & Recovery

[EXT-EMAIL] Email Service
[EXT-SMS] SMS Service
[EXT-PAY] Payment Processor
[EXT-MAP] Mapping Service
[EXT-AI] Google Gemini API
[EXT-ESIGN] E-signature Service
[EXT-STORAGE] File Storage (S3-compatible)
[EXT-DB] PostgreSQL Database
[EXT-REDIS] Redis Cache
[EXT-SEARCH] Search Engine (optional)
[EXT-MQ] Message Queue (optional)
[EXT-MON] Monitoring Services
[EXT-LOG] Logging Services
[EXT-CDN] Content Delivery Network
[EXT-IDP] Identity Provider
[EXT-SOCIAL] Social Media APIs
[EXT-CAL] Calendar APIs
[EXT-VIDEO] Video Conferencing
[EXT-GEOCOD] Geocoding Service
[EXT-VALID] Validation Service
[EXT-MARKET] Market Data API
[EXT-WEATHER] Weather API
[EXT-SCHOOL] School Data API
[EXT-CRIME] Crime Data API
[EXT-TRANS] Transportation API
[EXT-PERMITS] Construction Permits API
[EXT-MLS] MLS/IDX Feed
[EXT-BLOCKCHAIN] Blockchain/Ethereum
[EXT-BIOMETRIC] Biometric Authentication
[EXT-PUSH] Push Notification Service
[EXT-LOCALIZ] Localization Service
[EXT-TAX] Tax Calculation API
[EXT-ACCOUNT] Accounting Software
[EXT-ERP] ERP Systems
[EXT-LEGAL] Legal Research Service
```