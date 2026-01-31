# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
npm run start    # Start production server
```

## Architecture

This is a Next.js 16 portfolio project using:
- **App Router** - All routes live in `app/` directory
- **React 19** with Server Components by default
- **TypeScript** with strict mode enabled
- **Tailwind CSS v4** - Uses the new `@import "tailwindcss"` syntax and `@theme` directive in `app/globals.css`

### Key Files
- `app/layout.tsx` - Root layout with Geist font configuration
- `app/page.tsx` - Homepage (edit this to build the portfolio)
- `app/globals.css` - Global styles with CSS variables for theming (light/dark mode via `prefers-color-scheme`)

### Path Aliases
`@/*` maps to the project root (configured in `tsconfig.json`)
