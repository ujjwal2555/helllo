# WorkZen HRMS - Interactive HR Management System Prototype

## Overview

WorkZen HRMS is a comprehensive Human Resource Management System prototype built as a full-stack web application. It provides role-based access control for managing employees, tracking attendance, processing leave requests, generating payroll, and viewing analytics dashboards. The system supports four distinct user roles: Admin, HR Officer, Payroll Officer, and Employee, demonstrating end-to-end HR workflows. The application features a clean, modern interface based on Material Design principles with a professional purple and teal color palette.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Application Structure

The project uses a monorepo structure with `client/` for the React frontend, `server/` for the Express.js backend API, and `shared/` for common TypeScript types and database schema definitions, promoting code sharing and clear separation of concerns.

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite for development and optimized builds.
**Routing**: `wouter` is used for lightweight client-side routing with role-based protection.
**State Management**: React Context API (`AuthContext`) for authentication, TanStack Query for server state (data fetching, caching), and React hooks for local component state.
**UI Component Library**: Radix UI primitives are styled with Tailwind CSS, following the shadcn/ui component architecture, providing accessible and customizable UI elements.
**Styling System**: Tailwind CSS with a custom design system defined in `tailwind.config.ts`, utilizing CSS custom properties for dynamic theming.
**Design Philosophy**: Material Design principles are adapted for HR/enterprise software, focusing on clean information architecture for data-heavy tables, charts, and forms.

### Backend Architecture

**Framework**: Express.js on Node.js with TypeScript.
**API Design**: RESTful API with endpoints categorized for authentication, user management, attendance, leaves, payruns, and settings.
**Authentication & Authorization**: Express sessions with in-memory storage, bcrypt for password hashing, and middleware (`requireAuth`, `requireRole`) for route-level Role-Based Access Control (RBAC). Session cookies are secured with HTTP-only, secure, and SameSite=lax flags.
**Data Access Layer**: An abstraction layer (`storage.ts` with `IStorage` interface) facilitates database operations, allowing for flexible storage implementations.

### Database Architecture

**ORM**: Drizzle ORM provides type-safe database queries and schema management.
**Database**: PostgreSQL, specifically configured for Neon serverless with WebSocket support.
**Schema Design**: Defined in `shared/schema.ts`, includes tables for `users` (employees, salary, roles), `attendance` (daily records), `leaves` (applications, workflow), `payruns` (monthly payroll with JSONB for details), and `settings` (system configuration).
**Key Design Decisions**: Text-based primary keys for readability, embedded JSON for payrun items for denormalization, cascade deletes for referential integrity, and YYYY-MM-DD date format for simplified querying.
**Database Initialization**: `seed.ts` populates the database with demo accounts and sample data.

### Data Flow Architecture

Client requests via TanStack Query trigger API calls to Express, which validates authentication/authorization, processes business logic via the storage layer, executes Drizzle ORM queries against PostgreSQL, and returns data through the layers to update the React UI.

### Security Architecture

**Password Management**: Passwords are hashed with bcrypt (10 rounds).
**Session Security**: HTTP-only, secure, and SameSite=lax cookies protect against XSS, MITM, and CSRF attacks. A unique session secret is required for production.
**API Security**: All protected routes enforce authentication and role-specific permissions via middleware.

### Build & Deployment Strategy

**Development**: Vite dev server for frontend with HMR, `tsx` for backend auto-reloading.
**Production Build**: Vite builds static frontend assets, `esbuild` bundles backend code into a single Node.js process serving both.
**Environment Configuration**: Uses environment variables for sensitive data like database connection strings.

## External Dependencies

### Frontend Libraries

*   **UI Framework**: React 18, TypeScript
*   **UI Components**: Radix UI primitives (`@radix-ui/*`), styled with Tailwind CSS
*   **Styling**: Tailwind CSS, PostCSS, `class-variance-authority`, `clsx`, `tailwind-merge`
*   **Charts & Visualization**: Recharts
*   **Data Fetching**: TanStack Query (React Query)
*   **Form Management**: `react-hook-form`, `@hookform/resolvers`, Zod
*   **Date Handling**: `date-fns`
*   **Routing**: `wouter`

### Backend Libraries

*   **Web Framework**: Express.js
*   **Database**: Drizzle ORM, `@neondatabase/serverless` (PostgreSQL), `drizzle-kit`
*   **Authentication**: `express-session`, `memorystore`, `bcrypt`
*   **Development Tools**: `tsx`, Vite, `esbuild`

### Build & Development Tools

*   TypeScript
*   Vite
*   ESBuild
*   Drizzle Kit

### Replit-Specific Integrations

*   `@replit/vite-plugin-runtime-error-modal`
*   `@replit/vite-plugin-cartographer`
*   `@replit/vite-plugin-dev-banner`

### Third-Party Services

*   **Neon Database**: Serverless PostgreSQL (requires `DATABASE_URL` environment variable).