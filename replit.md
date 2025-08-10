# Patterned Admin Dashboard

## Overview

Patterned is a comprehensive lifestyle services locator platform that connects clients with professional beauty, grooming, wellness, and self-care service providers. The admin dashboard provides centralized management and analytics for the platform, enabling administrators to monitor user activity, manage bookings, track revenue, oversee reviews, and maintain platform quality.

The application serves as a management interface for a two-sided marketplace where clients can discover and book services from providers including hairstylists, barbers, makeup artists, nail technicians, estheticians, massage therapists, and wellness coaches.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom color theming and responsive design
- **Charts**: Recharts for data visualization and analytics dashboards

### Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod for runtime type checking and validation
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple

### Data Storage Solutions
- **Primary Database**: PostgreSQL accessed via Neon serverless driver
- **Schema Management**: Drizzle migrations with shared schema definitions
- **Data Models**: Comprehensive entities for users, clients, providers, bookings, reviews, payments, and promotions
- **Relationships**: Foreign key constraints linking clients to bookings, providers to services, and bookings to reviews/payments

### Authentication and Authorization
- **Session-based Authentication**: Traditional server-side sessions stored in PostgreSQL
- **User Roles**: Admin-only dashboard with role-based access patterns established
- **Security**: Express middleware for request logging and error handling

### API Design
- **RESTful Endpoints**: Standard HTTP methods for CRUD operations
- **Resource-based URLs**: Organized by entity types (clients, providers, bookings, etc.)
- **Validation Layer**: Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Analytics Endpoints**: Specialized dashboard statistics and KPI endpoints

### Development Architecture
- **Monorepo Structure**: Shared types and schemas between frontend and backend
- **Development Server**: Vite with HMR for frontend, tsx for backend development
- **Build Process**: Separate builds for client (Vite) and server (esbuild)
- **Type Safety**: End-to-end TypeScript with shared interfaces

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL database hosting
- **Database Driver**: @neondatabase/serverless for connection pooling

### UI and Design
- **Radix UI**: Comprehensive React component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for typography

### Development Tools
- **Vite**: Frontend build tool with development server
- **TSX**: TypeScript execution for Node.js development
- **ESBuild**: Fast JavaScript bundler for production builds
- **Drizzle Kit**: Database migrations and schema management

### Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **Date-fns**: Date manipulation and formatting utilities
- **Recharts**: Chart library for analytics visualizations

### Infrastructure
- **Replit**: Development and hosting platform integration
- **Express.js**: Web application framework for Node.js
- **Wouter**: Minimalist routing library for React