# Personal Accounting App

## Overview

This is a personal finance management application that helps users track income, expenses, and analyze spending habits. Built as a full-stack web application, it provides an intuitive interface for managing financial transactions, organizing them by categories, and generating visual reports. The application follows a utility-focused fintech design approach inspired by apps like Mint and YNAB, emphasizing clarity, trust, and efficient data processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing (replacing heavier solutions like React Router)
- Client-side code resides in the `client/` directory with a standard React application structure

**UI Component Strategy**
- **shadcn/ui** component library built on Radix UI primitives
- Components follow the "New York" style variant with customizable Tailwind configuration
- All UI components are co-located in `client/src/components/ui/` for easy access
- Custom design system with carefully crafted light/dark mode color palettes optimized for financial data

**Styling Approach**
- **Tailwind CSS** for utility-first styling with custom configuration
- Design system based on Material Design principles adapted for fintech
- Responsive design with mobile-first considerations
- Custom CSS variables for theming (light/dark mode support)
- Typography: Inter font for UI, JetBrains Mono for financial figures
- Color palette designed for trust and clarity (blues for primary, greens for income, reds for expenses)

**State Management**
- **TanStack Query (React Query)** for server state management and caching
- Handles data fetching, caching, synchronization, and background updates
- Custom query client configuration in `client/src/lib/queryClient.ts`
- No global client state library - leveraging React Query's built-in caching

**Key Pages & Features**
- Dashboard: Overview with statistics and charts (income/expense summaries, visualizations)
- Transactions: List view with filtering, searching, and CRUD operations
- Categories: Manage income/expense categories with icons and colors
- Reports: Time-series analysis with configurable date ranges and chart visualizations

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with TypeScript
- RESTful API design with JSON request/response format
- Routes defined in `server/routes.ts` with clean separation of concerns
- Middleware for JSON parsing, URL encoding, request logging, and error handling

**API Design Pattern**
- Resource-based endpoints (`/api/categories`, `/api/transactions`)
- Standard HTTP methods (GET, POST, DELETE) for CRUD operations
- Validation using Zod schemas with user-friendly error messages via `zod-validation-error`
- Consistent error responses with appropriate HTTP status codes

**Development vs Production**
- Development: Vite middleware integrated with Express for HMR
- Production: Static file serving from pre-built `dist/public` directory
- Build process uses esbuild for server bundling and Vite for client bundling

### Data Layer

**Database Strategy**
- **PostgreSQL** as the primary database (configured via Neon serverless driver)
- **Drizzle ORM** for type-safe database queries and schema management
- Schema-first approach with TypeScript types generated from database schema
- Database migrations managed through `drizzle-kit` in the `migrations/` directory

**Schema Design**
```
Categories Table:
- id (UUID primary key)
- name (text)
- type (income/expense)
- color (hex color)
- icon (icon name from registry)

Transactions Table:
- id (UUID primary key)
- type (income/expense)
- amount (decimal 12,2)
- description (text)
- categoryId (foreign key reference)
- date (timestamp)
```

**Data Validation**
- Schema validation using `drizzle-zod` to automatically generate Zod schemas from Drizzle tables
- Insert schemas with automatic ID generation omitted from client input
- Amount stored as decimal with specific precision for financial accuracy

**Temporary Storage Fallback**
- In-memory storage implementation (`MemStorage` class) as fallback/development option
- Initializes with default categories for immediate usability
- Same interface (`IStorage`) as database implementation for easy swapping

### External Dependencies

**UI & Component Libraries**
- **Radix UI**: Unstyled, accessible component primitives (dialogs, dropdowns, popovers, etc.)
- **Lucide React**: Icon library providing consistent iconography throughout the app
- **Recharts**: Charting library for visualizing financial data (bar charts, pie charts, line graphs)
- **react-hook-form**: Form state management with validation
- **date-fns**: Date manipulation and formatting utilities

**Database & ORM**
- **@neondatabase/serverless**: PostgreSQL driver optimized for serverless/edge environments
- **drizzle-orm**: TypeScript ORM with excellent type inference
- **drizzle-kit**: CLI tool for migrations and schema management
- **drizzle-zod**: Automatic Zod schema generation from Drizzle schemas

**Development Tools**
- **@replit/vite-plugin-***: Replit-specific development experience enhancements
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast bundling for production server code

**Styling Utilities**
- **tailwindcss**: Utility-first CSS framework
- **autoprefixer**: CSS vendor prefixing
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx** & **tailwind-merge**: Class name manipulation utilities

**Validation & Type Safety**
- **zod**: Runtime type validation and schema definition
- **@hookform/resolvers**: Integrates Zod with react-hook-form
- **zod-validation-error**: Converts Zod errors to human-readable messages