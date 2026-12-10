# Luxy Miles

Luxy Miles is a Next.js marketing website for a specialist ground transportation agency. It includes six service pages, an Insights library with three original MDX articles, a case study library, an About page, and a validated strategy enquiry workflow.

## Run locally

Use Node.js 22.13 or newer and pnpm 12.14.0, pinned in `package.json`. The project was verified with Node.js 24.

```sh
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Visitors can browse the site with the default configuration. To enable live enquiries, set a verified Resend sender, a monitored recipient, and the API key in `.env.local`. A verified booking URL can be configured separately. With the URL unset, the strategy-call button goes to the site's enquiry form.

## Project structure

| Path | Responsibility |
| --- | --- |
| `src/app` | App Router pages, route metadata, sitemap, robots, and API entry point |
| `src/components` | Shared layout, marketing sections, cards, forms, and UI primitives |
| `src/const` | Brand and navigation settings, asset paths, and shared option lists |
| `src/content` | Service copy, case study records, article metadata, MDX, and legal drafts |
| `src/lib` | Validation, analytics events, and metadata helpers |
| `src/server` | Enquiry validation, email delivery, and rate limiting |
| `src/style` | Design tokens, global and page styles, and self-hosted fonts |
| `src/types` | Content and enquiry types |
| `public/images` | Original illustrative editorial imagery generated for this project |
| `tests` | Enquiry integration tests and Playwright browser checks |

Edit an article in `src/content/insights` and its title, excerpt, date, and heading list in `src/content/articles.ts`. Register new MDX files in `src/content/insights/bodies.ts`. Case studies publish only with client permission and verified results with a definition, period, and source. Until then, the case studies page shows how Luxy Miles measures growth.

## Verification

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

For browser tests, run the site on port 3100 and install Chromium with `pnpm exec playwright install chromium`, or set `CHROME_EXECUTABLE` to a local Chrome binary. Then run `pnpm test:e2e`. Set `TEST_BASE_URL` to use a different port. To exercise the configured contact UI, start a separate local server with test-only values for `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`. The Playwright test intercepts delivery and simulates failure and success. The integration tests mock the Resend response and verify server-side delivery handling.

## Production configuration

- Add the official domain in `NEXT_PUBLIC_SITE_URL`. Leave indexing disabled until the production domain, pages, and metadata have been reviewed.
- Review the proposed wordmark, image choices, offer copy, and legal drafts. Add approved contact details and authentic client proof when available. The illustrative photography does not depict Luxy Miles staff or clients.
- Verify a real test enquiry reaches the monitored inbox before opening the form to traffic. Use the shared Redis settings for a multi-instance deployment and configure the client IP header that your hosting provider sets and sanitizes. The in-memory fallback is intended for local or single-instance deployments.
- If using GA4, add the measurement ID and disable enhanced measurement and ad features in the property. Analytics loads only after opt-in and sends explicit site events without form answers or contact details.
- Deploy to a Node.js-compatible Next.js host. The contact endpoint requires a server runtime. Review analytics, privacy, monitoring, and domain settings in the production environment.

The existing [requirements](luxy-miles-website-requirements.md) and [design guide](luxy-miles-website-design.md) provide the product and design context.
