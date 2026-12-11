# BIIN project conventions

- Use semantic surface tokens in components. Do not introduce colors or fonts outside the brand palette and Poppins.
- Use Server Components by default. Put `"use client"` only in leaf components that need browser APIs or interaction.
- Respect the logo's approved color pairs, clear space, shape, and minimum size. Do not add effects, rotate it, or distort it.
- Every animation needs a reduced-motion fallback. Content must remain visible without JavaScript.
- Keep site copy and structured data in `src/content`.
- Use one H1 on every page.
- Note the reason for changing a shared component in the commit message.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
