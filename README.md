# BIIN website — Phase 2

This repository contains BIIN's marketing site foundation, the Phase 1 “Built on the baseline” home page, and Phase 2 service pages. Work, About, and Contact still use phase placeholders. Client names, quotes, proof, metrics, and case-study records are illustrative until approved.

## Setup

Use Node.js 20.9 or newer. Run `npm install`, copy `.env.example` to `.env.local`, then run `npm run dev`.

The project keeps npm's cache and logs in `.npm-cache` on this workspace drive. This avoids filling the system drive during installs; the directory is ignored by Git.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve a production build
- `npm run lint` — ESLint with no warnings
- `npm run typecheck` — generate route types and run strict TypeScript
- `npm run format` — format project files
- `npm run check` — lint, typecheck, format check, and build

## Architecture

- `src/app/(site)` — public page routes and shared site layout
- `src/app/styleguide` — noindex component and theme reference
- `src/components/brand` — approved logo and brand motifs
- `src/components/ui` — reusable semantic UI
- `src/components/motion` — progressive motion primitives
- `src/components/layout` — header, footer, and page structures
- `src/features/home` — Phase 1 construction hero, service bento, split scroll, pinned work, process, and testimonials
- `src/features/services` — Phase 2 editorial service index and six service detail pages
- `src/features/work` — reusable case-study card for the later work page
- `src/content` — typed, CMS-ready records
- `src/lib` — class merging, environment validation, and SEO
- `public/brand` — supplied primary and reversed logo assets, plus the secondary wordmark derived from the approved primary shapes
- `public/fonts` — self-hosted Poppins WOFF2 files

## Adding content

Update the relevant typed record in `src/content`, then replace that route's `PhasePlaceholder` with its real sections. Keep one H1 and use semantic color tokens. Dynamic service and work routes derive their static paths from the corresponding content arrays.

The contact information, client names, testimonials, and case studies are placeholders and should be replaced before launch. The newsletter server action validates email but deliberately does not store it until BIIN connects a mailing list. Privacy and terms pages are labelled drafts. `NEXT_PUBLIC_SITE_URL` should be set to the canonical production URL.
