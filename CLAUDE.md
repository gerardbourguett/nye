# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Router v7 application with SSR disabled (SPA mode). It's a New Year's Eve countdown/celebration application built with React 19, TypeScript, and TailwindCSS v4.

## Development Commands

```bash
# Start development server with HMR at http://localhost:5173
pnpm run dev

# Type checking (generates types and runs tsc)
pnpm run typecheck

# Production build
pnpm run build

# Start production server
pnpm start
```

## Architecture

### Routing
- Routes are defined in [app/routes.ts](app/routes.ts) using React Router v7's route config
- Route files are located in `app/routes/` directory
- Each route can export `meta()` for SEO metadata and default component for rendering

### TypeScript Path Alias
- `~/` maps to `./app/` (configured in [tsconfig.json](tsconfig.json))
- Use `~/components/...`, `~/lib/...`, etc. for imports

### Theming
- ThemeProvider wraps the entire app in [app/root.tsx](app/root.tsx)
- Default theme is `dark` with localStorage persistence key `vite-ui-theme`

### Styling
- TailwindCSS v4 configured via Vite plugin
- UI components in `app/components/ui/` using shadcn/ui patterns
- Custom fonts loaded: Inter, Playfair Display, JetBrains Mono

### Configuration
- **SPA Mode**: SSR is disabled in [react-router.config.ts](react-router.config.ts) (`ssr: false`)
- Vite config uses React Router plugin, TailwindCSS plugin, and tsconfig paths resolution

## Key Dependencies
- `@number-flow/react` - animated number transitions
- `motion` (Framer Motion) - animations
- `react-share` - social sharing components
- `lucide-react` - icon library
