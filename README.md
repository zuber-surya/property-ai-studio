# Property AI Studio

An AI-powered real estate platform where buyers, sellers, agents, and administrators can manage properties, leads, appointments, documents, AI conversations, marketing, analytics, and CRM from one platform.

## Phase 1: Project Initialization - COMPLETED

This phase establishes the foundation for the application with enterprise-grade architecture following the specified requirements.

### Architecture Overview

We've implemented a clean separation between frontend and backend with:

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend**: FastAPI, Python 3.13, SQLAlchemy 2.x, Pydantic v2
- **Database**: PostgreSQL with Alembic migrations
- **DevOps**: Docker Compose for orchestration

### Directory Structure

```
property-ai-studio/
├── frontend/                 # Next.js 15 application
│   ├── src/
│   │   ├── app/             # App Router (layout.tsx, page.tsx)
│   │   ├── components/      # UI components (to be migrated from original)
│   │   ├── features/        # Feature modules
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utility libraries
│   │   ├── providers/       # React context providers
│   │   ├── services/        # Service layers
│   │   ├── store/           # State management
│   │   ├── types/           # TypeScript type definitions
│   │   ├── utils/           # Utility functions
│   │   └── config/          # Configuration files
│   ├── package.json         # Frontend dependencies
│   ├── Dockerfile           # Containerization
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── postcss.config.js    # PostCSS configuration
├── backend/                  # FastAPI application
│   ├── app/                 # Main application
│   │   ├── main.py          # Application entry point
│   │   ├── api/             # API routes
│   │   ├── core/            # Core configuration
│   │   ├── db/              # Database setup
│   │   ├── models/          # SQLAlchemy models
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data access layer
│   │   ├── dependencies/    # Dependency injection
│   │   ├── middleware/      # Custom middleware
│   │   ├── auth/            # Authentication system
│   │   ├── security/        # Security utilities
│   │   ├── utils/           # Utility functions
│   │   ├── exceptions/      # Custom exceptions
│   │   ├── events/          # Event handling
│   │   └── tests/           # Test suite
│   ├── requirements.txt     # Python dependencies
│   ├── Dockerfile           # Containerization
│   ├── alembic.ini          # Alembic configuration
│   └── alembic/             # Migration scripts
├── docker-compose.yml        # Service orchestration
├── .gitignore               # Git ignore rules
└── README.md                # This document
```

### Technology Stack

**Frontend:**
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- ESBuild for production bundling

**Backend:**
- FastAPI 0.110.0
- Python 3.13
- SQLAlchemy 2.0.30
- Pydantic 2.7.0
- Alembic for database migrations
- Psycopg2 for PostgreSQL connectivity
- Python-Jose for JWT handling
- Passlib for password hashing

**DevOps:**
- Docker & Docker Compose
- GitHub Actions CI (backend smoke tests + frontend build)

### Key Features Implemented

1. **Project Structure**: Organized following Domain-Driven Design principles
2. **Containerization**: Dockerfiles for both frontend and backend
3. **Orchestration**: Docker Compose with PostgreSQL service
4. **Configuration Management**: Environment-based configuration using pydantic-settings
5. **Database Setup**: SQLAlchemy with Alembic for migrations
6. **API Foundation**: FastAPI with CORS middleware ready
7. **Frontend Foundation**: Next.js 15 with App Router, Tailwind CSS configured

## Running the Application Locally

There are two runnable apps in this repo:

| App | Path | Purpose |
|-----|------|---------|
| Production stack | `frontend/` + `backend/` | Next.js + FastAPI + PostgreSQL |
| UI prototype | `/src` + `server.ts` | Designed React app with mock data and Gemini AI |

### Prerequisites

- **Git**
- **Node.js** 20+ and **npm**
- **Python** 3.11+ (3.13 recommended)
- **Docker Desktop** (for Docker Compose or PostgreSQL only)
- Optional: `make` (Windows: use Git Bash, WSL, or run the equivalent commands manually)

Clone the repo:

```bash
git clone <repository-url>
cd property-ai-studio
```

---

### Option A — Full stack with Docker Compose (recommended)

1. Start all services (frontend, backend, Postgres):

```bash
docker-compose up --build
```

This boots Postgres, runs backend migrations automatically, seeds a local admin user, then starts API + frontend.

Or with Make:

```bash
make rebuild
```

2. Open the apps:

| Service | URL |
|---------|-----|
| Frontend (Next.js) | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API docs (Swagger) | http://localhost:8000/docs |
| PostgreSQL (host) | `localhost:5433` |

3. Stop services:

```bash
docker-compose down
# or
make down
```

4. View logs:

```bash
docker-compose logs -f
# or
make logs
```

---

### Option B — Local development (without full Docker stack)

#### 1. Start PostgreSQL

Easiest: run only the database container:

```bash
docker-compose up -d db
```

Postgres is exposed on **port 5433** (`localhost:5433`).

#### 2. Configure the backend

Create `backend/.env`:

```env
SECRET_KEY=change-me-to-a-long-random-string
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
POSTGRES_SERVER=localhost
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=property_ai_studio
DEBUG=true
GEMINI_API_KEY=optional-gemini-key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin123!
```

> If you use Docker Postgres on host port `5433`, ensure your DB client/tooling targets `localhost:5433`. The app defaults to Postgres port `5432` unless your local Postgres is also on `5432`.

#### 3. Install and run the backend

```bash
cd backend
python -m venv .venv

# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1

# macOS / Linux
# source .venv/bin/activate

pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend: http://localhost:8000  
Swagger: http://localhost:8000/docs

#### 4. Install and run the Next.js frontend

In a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:3000

#### 5. Optional Make shortcuts

```bash
make install   # npm install (frontend) + pip install (backend)
make dev       # starts frontend and backend (requires DB + .env already set)
```

---

### Option C — UI prototype (`/src`) with designs

Use this to run the existing designed React app (mock data + Express + Gemini).

1. From the **repo root**, install dependencies:

```bash
npm install
```

2. Create a root `.env` (you can copy from `.env.example`):

```env
GEMINI_API_KEY=your_google_gemini_api_key
APP_URL=http://localhost:3000
```

3. Start the prototype:

```bash
npm run dev
```

4. Open http://localhost:3000

AI search/chat/loan features need a valid `GEMINI_API_KEY`. Without it, the UI still loads; AI API calls will fail.

---

### Quick reference

| Goal | Command | URL |
|------|---------|-----|
| Full stack (Docker) | `docker-compose up --build` | FE `:3000`, API `:8000` |
| DB only | `docker-compose up -d db` | Postgres `:5433` |
| Backend only | `cd backend && uvicorn app.main:app --reload --port 8000` | `:8000/docs` |
| Next.js only | `cd frontend && npm run dev` | `:3000` |
| UI prototype | `npm run dev` (repo root) | `:3000` |

> Do not run Option B frontend and Option C at the same time — both default to port `3000`.

### Deployment & monitoring (MVP)

1. **Environment**
   - Backend: `SECRET_KEY`, Postgres URL, optional `GEMINI_API_KEY`
   - Frontend: `NEXT_PUBLIC_API_URL` (default `http://localhost:8000/api/v1`)
2. **Migrations**: `cd backend && alembic upgrade head` (includes `cms_pages`, notifications)
3. **Docker**: `docker-compose up --build` for API + DB + frontend
4. **Health checks**
   - Liveness: `GET /health`
   - Readiness (DB): `GET /api/v1/health`
   - Admin snapshot: `GET /api/v1/admin/stats` (JWT admin)
5. Seed CMS pages from Admin → CMS (`about`, `contact`) and publish them for `/about` and `/contact`.

### Development Guidelines

1. **Backend**:
   - Keep business logic in services, not in controllers
   - Use dependency injection for services and repositories
   - Validate all inputs with Pydantic schemas
   - Follow REST API best practices with proper status codes
   - Implement comprehensive error handling

2. **Frontend**:
   - Use React Server Components where appropriate
   - Implement proper error boundaries
   - Follow atomic design principles for components
   - Use React Query for server state management
   - Implement proper loading and error states

### Contributing

Please ensure your contributions follow the established architecture patterns and coding standards.