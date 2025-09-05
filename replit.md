# Sugam KYC App

## Overview

Sugam KYC is a mobile-first web application designed to provide digital identity verification solutions specifically for rural and semi-urban India. The application focuses on accessibility for users with low digital literacy, limited bandwidth, and low-end devices. Built with React and TypeScript, it features a multi-step KYC flow with document capture, face verification, and multilingual support (Hindi, English, Bengali). The app includes offline functionality, voice guidance, and optimized UI components designed for mobile devices and users with varying technical expertise.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React-based single-page application (SPA) architecture with TypeScript for type safety. The frontend is built with Vite for fast development and optimized bundling. Key architectural decisions include:

- **Component-based Architecture**: Modular screen components for each KYC step (language selection, document selection, capture, preview, face verification, processing, success)
- **State Management**: Custom hooks (useKYCFlow) for centralized KYC flow state management, avoiding complex state management libraries for simplicity
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility and consistent design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design optimized for mobile devices
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
The backend follows a minimal Express.js server architecture with a clear separation between routes and storage layers:

- **Express.js Server**: RESTful API structure with middleware for logging and error handling
- **Storage Abstraction**: Interface-based storage pattern allowing for easy switching between in-memory and database storage
- **Development Setup**: Vite integration for hot module replacement in development mode

### Data Storage Solutions
The application uses a flexible storage approach suitable for different deployment scenarios:

- **Development**: In-memory storage using Map data structures for rapid prototyping
- **Production Ready**: Drizzle ORM configured for PostgreSQL with Neon Database integration
- **Database Schema**: Minimal user schema with UUID primary keys and proper constraints
- **Migration Support**: Drizzle Kit for schema migrations and database management

### Mobile-First Design Patterns
The architecture prioritizes mobile user experience through several design decisions:

- **Progressive Web App Capabilities**: Service worker support for offline functionality
- **Responsive Design**: Mobile-first CSS with touch-friendly interfaces
- **Network Optimization**: Built-in offline detection and graceful degradation
- **Voice Guidance**: Accessibility features for users with low digital literacy

### Performance Optimizations
Several architectural choices optimize performance for low-end devices and limited bandwidth:

- **Code Splitting**: Vite's automatic code splitting for smaller initial bundle sizes
- **Image Optimization**: Placeholder simulation for document capture with lazy loading
- **Minimal Dependencies**: Careful selection of lightweight libraries to reduce bundle size
- **CSS Variables**: Efficient theming system without JavaScript runtime overhead

### Security Considerations
The application implements security best practices for KYC applications:

- **Environment-based Configuration**: Separate development and production configurations
- **Database Security**: Parameterized queries through Drizzle ORM to prevent SQL injection
- **Session Management**: Cookie-based session handling with PostgreSQL session store
- **HTTPS Enforcement**: Production configurations assume secure transport

### Development Experience
The architecture prioritizes developer productivity and code quality:

- **TypeScript**: Full type safety across frontend and backend
- **Hot Module Replacement**: Fast development feedback with Vite
- **Error Handling**: Centralized error handling with development overlays
- **Code Organization**: Clear separation between client, server, and shared code