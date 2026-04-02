# Project Instructions

This project is a plain React app built with Vite. It is no longer a Next.js codebase.

## Stack

- React 19
- Vite 6
- TypeScript
- Tailwind CSS 4
- React Router

## Structure

- `src/main.tsx` bootstraps the app
- `src/App.tsx` defines the client routes
- `src/components/ChatUI.tsx` contains the main product UI
- `src/styles.css` contains the global Tailwind and base styles
- `public/` contains static assets

## Working Notes

- Prefer SPA-safe routing assumptions
- Keep `/` and `/chat` working as client routes
- Do not introduce Next.js-specific patterns or files
- Keep the local dev server on port `3000`
