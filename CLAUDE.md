# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Development server**: `npm run dev` (starts Vite dev server with Express backend)
- **Production build**: `npm run build` (builds React frontend with Vite and bundles server with esbuild)
- **Production start**: `npm start` (runs the built Node.js server)
- **Linting**: `npm run lint` (runs TypeScript type checking with `tsc --noEmit`)
- **Dependency installation**: `npm install`

## Architecture Overview

### Technology Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Backend**: Express.js server (same server.ts serves both API and static assets)
- **AI Integration**: Google Gemini AI (`@google/genai`)
- **State Management**: React hooks (`useState`, `useMemo`, `useEffect`) within React components
- **Styling**: Tailwind CSS utility-first classes

### Project Structure
```
src/
├── components/          # Reusable React components
│   ├── UI components (Button, Card, Form, etc.)
│   ├── Feature components (AIChatbot, PropertyGrid, AdminDashboard, etc.)
│   └── Layout components (Header, Footer, Layout)
├── data/                # Mock data arrays (properties.ts, leads.ts)
├── types.ts             # Global TypeScript interfaces and types
├── App.tsx              # Main application with role-based routing (admin/customer)
├── main.tsx             # React entry point
└── index.css            # Tailwind directives and base styles

Key directories:
- components/ui: Reusable UI primitives
- components/*: Feature-specific components (admin views, customer views, modals)
- data: Hardcoded data for properties, leads, tasks (used for demo)
```

### Key Features & Data Flow
1. **Role-Based UI**: 
   - Admin users see admin sidebar with 9-tab CRM dashboard
   - Customer users see customer dashboard and property search
   - Authentication state managed in `App.tsx` via `currentUser` state

2. **AI Features** (powered by Gemini API):
   - `/api/search`: Natural language property search with filter extraction
   - `/api/chat`: Conversational AI assistant with property context
   - `/api/loan-analysis`: Mortgage affordability analysis

3. **Data Flow**:
   - Mock data imported from `src/data/properties.ts` and `src/data/leads.ts`
   - State managed in `App.tsx` using React state properties (`properties`, `leads`, `tasks`, `notifications`)
   - API endpoints in `server.ts` process AI requests using mock data
   - UI components receive data as props from `App.tsx`

4. **Styling & Responsiveness**:
   - Tailwind CSS utility classes for responsive design
   - Dark/light mode support via Tailwind's dark variant
   - Component-based styling with reusable UI primitives

### Common Development Tasks
- **Adding a new component**: Create in `src/components/` and import where needed
- **Adding a new API route**: Modify `server.ts` (Express routes)
- **Updating types**: Modify `src/types.ts` (shared interface definitions)
- **Styling**: Use Tailwind utility classes in JSX; modify `tailwind.config.js` via `vite.config.ts` if needed
- **State updates**: Lift state to `App.tsx` if shared across multiple components; otherwise use local component state

### Important Files
- `package.json`: Scripts, dependencies, and devDependencies
- `README.md`: Feature overview and getting started instructions
- `server.ts`: Express server with API endpoints and Vite middleware
- `src/App.tsx`: Main app logic, state management, and routing
- `src/types.ts`: Centralized TypeScript interfaces
- `vite.config.ts`: Vite configuration with Tailwind and React plugins

### Code Conventions
- **TypeScript**: Strict mode enabled via `tsconfig.json`
- **Component organization**: Feature-based colocation (components grouped by feature)
- **State management**: Prefer lifting state to common ancestor (App.tsx) for shared state
- **Styling**: Tailwind utility classes; avoid custom CSS unless necessary
- **API calls**: Use `fetch` with relative paths (same-origin) to `/api/*` endpoints

This CLAUDE.md provides essential context for Claude Code to effectively navigate, modify, and extend the codebase while respecting existing patterns and conventions.