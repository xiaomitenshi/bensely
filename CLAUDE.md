# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build (also the main type check, since there is no separate `tsc` script)
- `npm run start`: serve the production build
- `npm run lint`: ESLint (flat config in `eslint.config.mjs`, using `eslint-config-next` core-web-vitals and TypeScript presets)

There is no test framework set up yet.

## Stack and architecture

The project is an early-stage Next.js **16.5** App Router app (React 19.3, TypeScript strict) that is still close to the `create-next-app` scaffold. Everything lives under `app/`, and the `@/*` path alias maps to the repo root.

Your training data may not cover this Next.js version. As AGENTS.md says, read the bundled docs in `node_modules/next/dist/docs/` (`app/`, `architecture/`, `messages/`, `index.md`, `llms.txt`) before writing Next.js code.

Settings in `next.config.ts` that change how code must be written:

- **`cacheComponents: true`**: Cache Components mode is on. Caching and dynamic rendering follow the `"use cache"` / Suspense model, not the older `fetch` cache or route segment config options. Check the docs before adding data fetching or `export const dynamic`-style config.
- **`partialPrefetching: true`**: partial prefetching for navigation is turned on.
- **Tailwind CSS v4 through a Turbopack loader**: there is no PostCSS config. Turbopack runs every `*.css` file through `@tailwindcss/turbopack`, as set in `turbopack.rules`. `app/globals.css` uses `@import "tailwindcss"`. Don't add a `postcss.config` or a `tailwind.config` file.
- **`experimental.agentFeedback: true`**: `next dev` rewrites AGENTS.md and expects a Next.js feedback-reporting pass at the end of a task (see AGENTS.md).
- `devIndicators: false`.

Typed route helpers are on: `app/layout.tsx` uses the global `LayoutProps<"/">` type, generated into `.next/types`. Use `PageProps<"/route">` and `LayoutProps<...>` instead of writing prop types by hand.

Fonts are Geist and Geist Mono, loaded through `next/font/google` in the root layout and exposed as the CSS variables `--font-geist-sans` and `--font-geist-mono`.
