# Seu Novo Marido - Marketplace de Serviços Domésticos

## Overview

This is a Brazilian domestic services marketplace called "Seu Novo Marido!" (Your New Husband!). The platform connects homeowners with service providers for various household tasks like electrical work, furniture assembly, painting, and general repairs. The application is built as a single-page website with a modern, responsive design focusing on service discovery and booking functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single-Page Application (SPA)**: Built with vanilla HTML5, CSS3, and JavaScript without frameworks
- **Responsive Design**: Mobile-first approach using CSS Grid and Flexbox for layout management
- **Component-Based Structure**: Modular CSS classes and JavaScript functions for reusable UI components
- **Client-Side State Management**: Local storage and in-memory JavaScript objects for managing user favorites and service data
- **Smooth Scrolling Navigation**: Single-page navigation with smooth scrolling between sections

### Design System
- **Typography**: Google Fonts (Poppins) for consistent typography across the platform
- **Icons**: Font Awesome 6.4.0 for consistent iconography
- **Color Palette**: CSS custom properties (variables) for maintainable color theming with blue primary colors (#2563eb) and yellow accents (#fbbf24)
- **Shadows and Elevation**: Consistent shadow system using CSS custom properties for depth perception

### Data Structure
- **Service Catalog**: Predefined JavaScript array containing comprehensive service information including:
  - Service metadata (ID, name, description, category)
  - Pricing information (current price, original price, promotion status)
  - Visual elements (icons, categories)
  - Popularity metrics for ranking
- **Category System**: Services organized by categories (electrical, assembly, painting, etc.)
- **Favorites System**: Client-side favorite management with persistent storage

### User Interface Components
- **Hero Section**: Landing area with call-to-action for service discovery
- **Service Grid**: Card-based layout for service browsing with filtering capabilities
- **Modal System**: Overlay components for detailed service views and interactions
- **Responsive Navigation**: Fixed header with smooth scroll navigation and favorites counter
- **Interactive Elements**: Hover effects, button states, and micro-animations

## External Dependencies

### CDN Resources
- **Google Fonts API**: Poppins font family for typography
- **Font Awesome CDN**: Version 6.4.0 for icons and visual elements

### Browser APIs
- **Local Storage API**: For persisting user favorites and preferences
- **Intersection Observer API**: For scroll-based animations and navigation highlighting
- **CSS Custom Properties**: For dynamic theming and consistent design tokens

### Development Dependencies
- **Modern Web Standards**: ES6+ JavaScript features, CSS Grid, Flexbox
- **Progressive Enhancement**: Graceful degradation for older browsers
- **Accessibility Standards**: WCAG-compliant markup and interaction patterns

The architecture prioritizes simplicity, performance, and user experience with a focus on Brazilian Portuguese localization and domestic service marketplace functionality.