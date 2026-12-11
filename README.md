# BIIN

BIIN's Next.js website. Client proof, case studies, team details, contact information, and legal text contain pre-launch placeholders; see the checklist below before publishing.

## Local development

Use Node.js 20 or newer and npm. Copy `.env.example` to `.env.local`, then run:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run check` before committing. It runs ESLint, TypeScript, Prettier, and a production build. `npm run build` and `npm run start` run a production build locally.

## Site structure

- `src/app/(site)/`: public routes and their metadata.
- `src/features/`: page sections and interactive components.
- `src/content/`: editable copy, service and work data, and structured content.
- `content/insights/*.mdx`: Insights articles. `src/lib/insights.ts` validates frontmatter and provides the repository API.
- `src/components/`: shared layout, UI, and motion primitives.
- `src/lib/`: environment validation and SEO helpers.

Server Components render the primary content. Interactive sections respect reduced motion, and the core pages remain readable without JavaScript. The `/styleguide` route is an internal reference and is excluded from indexing.

Insights articles and category variants are generated at build time. Category links keep `?category=` in the browser URL and rewrite to the matching static page, so filtering still works without JavaScript. Pagination appears when a category or the full collection exceeds nine published posts.

## Vercel deployment

1. Import this repository into Vercel and select the `development` branch for previews. Configure the production branch only when content and contact delivery are ready. The current Vercel project has been deployed by direct upload, so connect the GitHub repository if automatic Git deployments are wanted.
2. Set `NEXT_PUBLIC_SITE_URL` to the final origin for each deployment environment. This value generates canonical URLs, sitemap entries, Open Graph URLs, and structured data. Set `CONTACT_WEBHOOK_URL` to an HTTPS endpoint that accepts the contact form JSON payload. See `.env.example`.
3. In the Vercel project dashboard, enable Web Analytics and Speed Insights. The packages are installed and render on Vercel deployments. [Vercel Web Analytics](https://vercel.com/docs/analytics) provides a cookie-free analytics option; confirm its configuration and privacy text before launch. [Speed Insights setup](https://vercel.com/docs/speed-insights/quickstart) describes the dashboard switch.
4. Build and inspect a preview deployment, then run the pre-launch checks. Promote the approved build to production.

**Production deployment is pending:** BIIN has not supplied the contact webhook URL. Without it, the contact action logs preview submissions to the server console. Do not enable the public production form until delivery, access, and retention are confirmed.

## Pre-launch checklist

- Replace all placeholder copy, client names and logos, testimonials, proof metrics, and endorsements with approved material in `src/content/home.ts` and related content.
- Replace illustrative work case studies, results, cover art, client details, and quotes in `src/content/work.ts`; verify each case's metadata and Open Graph image.
- Replace the seven Insights placeholder articles, editorial author profiles, and illustrative artwork with approved writing and assets. Connect or remove the Insights newsletter and article feedback stubs; neither stores submissions yet.
- Replace About timeline milestones, team names, roles, LinkedIn links, and initials portraits with approved details and real photos in `src/content/about.ts`.
- Replace static email, phone, address, office hours, and social URLs in `src/content/site.ts` and `src/content/contact.ts` with BIIN's actual contact details.
- Configure and test `CONTACT_WEBHOOK_URL` end to end. The current per-IP rate limit is in process memory; use a shared store before scaling to multiple instances. Connect or remove the newsletter form, which currently does not subscribe visitors.
- Obtain legal review of `src/content/legal.ts`; complete business identity, provider, retention, and contact details. Confirm actual analytics settings and update the privacy page accordingly.
- Set the production `NEXT_PUBLIC_SITE_URL`; verify canonical tags, sitemap, robots, Open Graph images, and JSON-LD on the final domain.
- Check every public route on mobile for Lighthouse performance, accessibility, best practices, and SEO; keyboard navigation, reduced motion, no-JavaScript rendering, and 360px overflow.
