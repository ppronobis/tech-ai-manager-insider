# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Tech AI Manager Insider is a German-language static landing page for a newsletter targeting Technical AI Managers. The page is optimized for newsletter subscription conversion.

## Development Commands

```bash
npm install       # Install dependencies
npm run dev       # Start development server (runs on http://localhost:3000)
npm run build     # Build for production
npm run preview   # Preview production build
```

## Architecture

### Tech Stack
- React 19 + TypeScript
- Vite (dev server and bundler)
- Tailwind CSS (loaded via CDN in index.html)

### File Structure
- `App.tsx` - Main application component with landing page layout (Hero, Benefits, Testimonials, CTAs)
- `index.tsx` - React entry point
- `types.ts` - Shared TypeScript interfaces (BenefitProps)
- `components/BenefitCard.tsx` - Reusable benefit/feature card component

### Key Patterns
- Components use Tailwind utility classes with gradient and glass-morphism effects
- Path alias `@/*` maps to project root
- Multiple CTAs placed strategically (Hero, Mobile Menu, after Benefits, after Testimonials)
- Email validation with regex before form submission
- Responsive design with mobile-first breakpoints

### Conversion Optimization
The landing page includes:
- Primary CTA in Hero section
- CTA button in mobile navigation menu
- Secondary CTA after Benefits section
- Final CTA after Testimonials section
- Client-side email validation
