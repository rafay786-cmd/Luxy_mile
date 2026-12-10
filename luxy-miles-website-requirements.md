# Luxy Miles --- Website Product & Engineering Requirements

**Document type:** Product requirements + implementation specification\
**Project:** Luxy Miles marketing agency website\
**Primary framework:** Next.js (App Router)\
**Status:** Ready for design and implementation\
**Reference business:** [Limo Marketer](https://limomarketer.com/)\
**Prepared:** December 10, 2026

------------------------------------------------------------------------

## 1. Product interpretation

### 1.1 Business model

This specification assumes **Luxy Miles is a specialist digital
marketing and growth agency serving limousine, black-car, chauffeur,
party-bus, minibus, and motorcoach operators**.

This interpretation follows the business model of the supplied reference
website, Limo Marketer. It does **not** assume Luxy Miles is a
passenger-facing limousine operator accepting ride reservations.

If Luxy Miles is instead intended to provide limousine rides directly to
passengers, this document is the wrong product brief and should be
replaced with a transportation booking website specification.

### 1.2 Product vision

Build a premium, modern, conversion-focused agency website that makes
ground-transportation operators confident that Luxy Miles understands
their industry and can help them generate qualified enquiries, improve
booking conversion, and measure marketing performance.

The website must:

-   Explain the agency's specialist positioning quickly.
-   Turn qualified visitors into strategy-call or audit enquiries.
-   Present services in a clear, outcome-oriented way.
-   Demonstrate credibility through verifiable case studies and client
    feedback.
-   Educate operators through useful articles, guides, and videos.
-   Make it easy to contact the team from every important page.
-   Be fast, accessible, mobile-first, SEO-ready, and straightforward to
    maintain.

### 1.3 Reference research and principles

The supplied reference was reviewed across its homepage, services,
about, conversion guidance, SEO strategy, case studies, testimonials,
contact, and blog content.

Useful patterns to adapt---not copy verbatim:

1.  **Specialist positioning:** speak directly to limo, black-car,
    party-bus, and ground-transportation operators rather than
    presenting as a generic marketing agency.
2.  **Business outcomes:** connect marketing activity to leads,
    qualified enquiries, bookings, revenue, and return on ad spend.
3.  **Clear service tiers:** explain a core growth offer and a broader
    long-term growth offer.
4.  **Proof-led storytelling:** show operator challenges, work
    performed, and measurable outcomes where evidence exists.
5.  **Education:** publish practical operator interviews, training, and
    articles.
6.  **Repeated conversion paths:** keep phone/email contact and a clear
    next action visible throughout the site.
7.  **Full-funnel thinking:** marketing should cover acquisition, lead
    handling, follow-up, and measurement---not just clicks.
8.  **Local search depth:** create relevant service and location content
    rather than relying on a few generic pages.

Reference pages: - Homepage: https://limomarketer.com/ - Services:
https://limomarketer.com/services/ - About:
https://limomarketer.com/about-us/ - Website conversion:
https://limomarketer.com/website-build-for-conversion/ - SEO strategy:
https://limomarketer.com/seo-strategy/ - Case studies:
https://limomarketer.com/case-study/ - Testimonials:
https://limomarketer.com/testimonials/ - Contact:
https://limomarketer.com/contact-us/ - Blog:
https://limomarketer.com/blog/

**Important:** Luxy Miles must use its own copy, visual identity,
photography, case studies, testimonials, and claims. Do not copy the
reference site's wording, design assets, client identities, metrics, or
proprietary materials. All proof must be supplied and approved by Luxy
Miles.

------------------------------------------------------------------------

## 2. Goals, audiences, and conversion

### 2.1 Primary business goals

-   Generate qualified consultation requests.
-   Generate requests for a free or introductory marketing audit, if
    Luxy Miles chooses to offer one.
-   Communicate specialist expertise and differentiate from generalist
    agencies.
-   Build trust with proof, process transparency, and useful educational
    content.
-   Capture newsletter subscribers, where a newsletter is actively
    maintained.

### 2.2 Primary audiences

**Established limousine and black-car operators** - Have a fleet,
recurring customers, and an existing marketing budget. - Want more
profitable direct bookings and less dependence on third-party
platforms. - Need reliable lead attribution and transparent campaign
reporting.

**Party-bus, sprinter, minibus, and motorcoach operators** - Need leads
for higher-value group bookings, events, corporate work, and seasonal
demand. - Need campaigns that account for vehicle capacity, trip value,
and service area.

**Growing owner-operators** - Need a professional digital presence,
local visibility, and a repeatable enquiry process. - May need a
foundational website and marketing plan before paid media scaling.

**Multi-location transportation businesses** - Need location-specific
landing pages, reporting, campaign structure, and consistent lead
handling.

### 2.3 Core user questions

Within the first screen, visitors should understand:

-   Who does Luxy Miles help?
-   What business problem does it solve?
-   What services does it provide?
-   Why should an operator trust it?
-   What is the next step?

### 2.4 Primary conversion actions

1.  **Book a strategy call** --- primary CTA.
2.  **Request a marketing audit** --- secondary CTA, only if offered.
3.  **Call Luxy Miles** --- click-to-call on mobile and desktop.
4.  **Email Luxy Miles** --- direct email link.
5.  **Subscribe to insights** --- optional secondary conversion.

Every CTA must lead to a real working destination. Do not display
placeholder links as if they work.

------------------------------------------------------------------------

## 3. Brand and visual direction

### 3.1 Brand personality

Luxy Miles should feel:

-   Premium, composed, and confident.
-   Commercially sharp rather than flashy.
-   Specialist and knowledgeable.
-   Modern and technology-enabled.
-   Approachable to owner-operated businesses.

### 3.2 Suggested visual direction

Use a refined luxury/editorial aesthetic without making the agency look
like a limousine booking operator.

Suggested palette (final values can be adjusted during design):

  Token        Suggested value   Use
  ------------ ----------------- ------------------------------------
  Ink          `#111318`         Main dark backgrounds and headings
  Midnight     `#191E27`         Dark panels and footer
  Champagne    `#C9A96E`         Accent, highlights, small details
  Warm ivory   `#F7F5F0`         Main light background
  White        `#FFFFFF`         Cards and contrast
  Slate        `#69717D`         Secondary text
  Border       `#E5E1D9`         Dividers and card borders
  Success      `#267A55`         Form success states
  Error        `#B42318`         Form errors

Use champagne sparingly. Avoid excessive gradients, gold text on every
section, generic luxury clichés, and low-contrast typography.

### 3.3 Typography

Use a sophisticated display face for headings and a highly readable
sans-serif for body copy.

Suggested pairing: - Display: `DM Serif Display` or
`Playfair Display`. - UI/body: `Inter` or `Geist Sans`.

Load fonts with `next/font` to avoid layout shift.

### 3.4 Photography and imagery

Use licensed, authentic imagery: - Professional black cars, executive
sedans, SUVs, sprinter vans, and party buses. - Real operators,
dispatchers, chauffeurs, and teams where available. - Genuine
campaign/reporting imagery only when it contains no confidential client
information. - Editorial photos of business owners and transportation
environments.

Do not use a random limousine hero image that implies Luxy Miles itself
provides rides. The imagery should support the agency's specialist
audience.

### 3.5 Motion

Use restrained transitions: - Short fade/translate reveals. - Subtle
hover states on cards and buttons. - Smooth anchor scrolling where
appropriate. - No scroll hijacking. - Respect
`prefers-reduced-motion`. - Motion must not delay content visibility or
harm mobile performance.

------------------------------------------------------------------------

## 4. Information architecture

### 4.1 Main navigation

-   Home
-   Services
    -   Google Ads / PPC
    -   SEO for Limo Companies
    -   Website Design & Conversion
    -   Local SEO / Google Business Profile
    -   Lead Follow-Up & CRM Automation
    -   Reputation Management
    -   AI Search Visibility (optional; only if genuinely offered)
-   Case Studies
-   About
-   Insights
-   Contact

Persistent navigation CTA: **Book a Strategy Call**

Mobile navigation: - Accessible menu button. - Focus trap while open. -
Escape closes menu. - Menu closes after route navigation. - All
navigation links remain keyboard accessible.

### 4.2 Required routes

  Route                         Purpose                          Priority
  ----------------------------- -------------------------------- ----------
  `/`                           Main conversion homepage         P0
  `/services`                   Service overview                 P0
  `/services/google-ads`        Paid search service              P0
  `/services/limo-seo`          Organic SEO service              P0
  `/services/website-design`    Website and conversion service   P1
  `/services/local-seo`         Local visibility service         P1
  `/services/lead-automation`   CRM and follow-up service        P1
  `/case-studies`               Proof library                    P0
  `/case-studies/[slug]`        Individual story                 P1
  `/about`                      Agency story and values          P0
  `/insights`                   Article listing                  P1
  `/insights/[slug]`            Article detail                   P1
  `/contact`                    Contact and enquiry form         P0
  `/privacy`                    Privacy policy                   P0
  `/terms`                      Terms of use                     P1
  `/thank-you`                  Form completion confirmation     P0
  `/sitemap.xml`                XML sitemap                      P0
  `/robots.txt`                 Crawler directives               P0

Optional future routes: - `/resources` - `/newsletter` - `/careers` -
`/locations/[city]` only when Luxy Miles has a genuine location-specific
offer and unique content.

Do not generate hundreds of thin city pages. Location pages must contain
genuinely useful local information.

------------------------------------------------------------------------

## 5. Page-by-page requirements

## 5.1 Homepage (`/`)

The homepage is the primary sales page. It must have a clear narrative
and several opportunities to enquire.

### Section 1 --- Header

-   Luxy Miles logo/wordmark.
-   Main navigation.
-   Phone number, if provided and staffed.
-   Primary CTA: "Book a Strategy Call".
-   Sticky behavior after a small scroll threshold, if it does not
    obstruct content.
-   Mobile menu with accessible interaction.

### Section 2 --- Hero

Suggested messaging direction:

**Eyebrow:** GROWTH MARKETING FOR GROUND TRANSPORTATION

**Headline:** More qualified leads. More direct bookings. A stronger
transportation business.

**Supporting copy:** Luxy Miles helps limousine, black-car, and group
transportation operators attract the right customers, convert more
enquiries, and understand what is driving revenue.

**Primary CTA:** Book a Strategy Call\
**Secondary CTA:** Explore Our Services

Hero visual: - High-quality editorial image or composed image/video
showing premium ground transportation. - Optional visual overlay showing
an anonymized campaign/reporting interface. - Never fabricate dashboard
numbers or imply a real client result.

### Section 3 --- Trust strip

Show only approved, verifiable proof: - Years of relevant experience. -
Number of operators served. - Verified leads generated. - Verified
managed ad spend. - Genuine partner/platform badges.

If the business is new or has no approved statistics, replace metrics
with qualitative trust statements such as: - Built around ground
transportation. - Clear reporting. - Strategy tied to business
outcomes. - Practical operator-focused support.

Never invent metrics, logos, awards, reviews, or partner status.

### Section 4 --- Problem and positioning

Explain why generic marketing often misses the economics of
transportation businesses: - Different margins across vehicle
categories. - Seasonal and event-driven demand. - Different service
areas and airport routes. - High-value corporate and group bookings. -
Lead response speed and quote follow-up. - Need to distinguish clicks
and enquiries from completed bookings.

Headline direction: **Your marketing should understand the way your
fleet makes money.**

### Section 5 --- Services overview

Create visually distinct service cards:

1.  **Google Ads & PPC**
    -   Capture high-intent searches.
    -   Structure campaigns by service, geography, and vehicle
        economics.
    -   Track calls, forms, qualified leads, and booked jobs where data
        is available.
2.  **SEO for Limousine Companies**
    -   Technical SEO.
    -   Service-specific pages.
    -   Local and airport-intent content.
    -   Content strategy and ethical authority building.
3.  **Website Design & Conversion**
    -   Fast, mobile-first websites.
    -   Clear service and fleet information.
    -   Conversion-focused landing pages.
    -   Strong calls to action and enquiry forms.
4.  **Local SEO & Google Business Profile**
    -   Profile optimization.
    -   Accurate business information.
    -   Review strategy.
    -   Local visibility reporting.
5.  **Lead Follow-Up & CRM Automation**
    -   Lead routing.
    -   Immediate acknowledgement.
    -   Follow-up sequences.
    -   Pipeline visibility and lost-lead analysis.
6.  **Reputation & Reviews**
    -   Ethical review requests.
    -   Review monitoring.
    -   Response workflows.
    -   Reputation reporting.

Each card links to its dedicated service page.

### Section 6 --- How it works

Use a four-step process:

1.  **Discover** --- understand the fleet, services, service area,
    margins, seasonality, and current lead process.
2.  **Build** --- develop the strategy, tracking, campaigns, landing
    pages, and content plan.
3.  **Optimize** --- improve lead quality, conversion, and follow-up
    based on evidence.
4.  **Scale** --- expand channels and locations when unit economics
    support it.

### Section 7 --- Case study preview

Display up to three approved case studies.

Each card should show: - Client name or approved anonymized
descriptor. - Market/region, if permission exists. - Business type. -
Challenge. - Work performed. - Verified outcome and measurement
period. - Link to full story.

Use no made-up metrics. If no approved case studies exist at launch, use
a "How we approach growth" section instead.

### Section 8 --- Why Luxy Miles

Possible differentiators, subject to truth: - Transportation-focused
strategy. - Clear, understandable reporting. - Full-funnel thinking. -
No vanity-metric reporting. - Direct communication. - Sustainable,
ethical SEO practices.

Avoid absolute promises such as guaranteed rankings, guaranteed
bookings, or guaranteed revenue.

### Section 9 --- Testimonials

Use genuine client quotes with written permission. Include: - Full name
or approved attribution. - Company. - Location, if approved. - Optional
photo/logo with permission.

If reviews are not available, omit the section until authentic feedback
exists.

### Section 10 --- Insights preview

Show three latest articles with: - Category. - Publish date. - Reading
time. - Title. - Short excerpt. - Read link.

### Section 11 --- Final CTA

Headline direction: **Let's find the next growth opportunity in your
market.**

CTA: Book a Strategy Call

Supporting text should set expectations for what happens after
submitting the form.

### Section 12 --- Footer

-   Logo and short positioning statement.
-   Navigation links.
-   Service links.
-   Contact details.
-   Social links, only if active.
-   Newsletter form, only if maintained.
-   Privacy and terms.
-   Copyright year generated dynamically.

------------------------------------------------------------------------

## 5.2 Services overview (`/services`)

Purpose: explain the complete growth system and help visitors identify
the right service.

Required content: - Intro hero with operator-specific positioning. -
Summary of the problems Luxy Miles solves. - Service cards linking to
dedicated pages. - Explanation of how services work together. - Example
engagement process. - FAQ section. - CTA to book a strategy call.

Do not make the page a wall of generic agency buzzwords. Connect each
service to a transportation operator's actual workflow.

## 5.3 Google Ads / PPC (`/services/google-ads`)

Include: - High-intent search advertising for limo, black-car, airport,
corporate, event, and group transportation. - Campaign segmentation by
service, geography, and vehicle category. - Search-term review and
negative keyword management. - Ad copy and landing-page alignment. -
Call and form conversion tracking. - Qualified-lead and booked-job
feedback when CRM data is available. - Budget pacing and reporting. -
Explanation of what Luxy Miles needs from the client.

CTA: Discuss Your Ad Strategy

Do not promise a fixed cost per lead or guaranteed ad performance.

## 5.4 SEO for limo companies (`/services/limo-seo`)

Include: - Technical SEO audit. - Search intent and keyword mapping. -
Service pages. - Vehicle/category pages where useful. - Airport and
location pages with unique local value. - On-page metadata, headings,
internal links, and image alt text. - Content planning. - Ethical
digital PR and link acquisition. - Search Console and analytics
reporting. - Realistic explanation that organic SEO takes time and is
not guaranteed.

CTA: Request an SEO Review

## 5.5 Website design (`/services/website-design`)

Include: - Conversion-first page structure. - Mobile-first
implementation. - Fleet and service presentation. - Fast loading and
Core Web Vitals. - Clear contact options and quote-request forms. -
Reviews and trust signals, when authentic. - Analytics and conversion
tracking. - Content migration and launch process.

CTA: Discuss Your Website

## 5.6 Local SEO (`/services/local-seo`)

Include: - Google Business Profile setup/optimization, subject to
platform rules. - Business name, address/service area, phone, and
category consistency. - Service descriptions and photos. - Review
acquisition and response process. - Local citations where appropriate. -
Location landing pages with real local information. - Reporting for
calls, website visits, direction requests, and local visibility where
available.

Never create fake business locations or reviews.

## 5.7 Lead automation (`/services/lead-automation`)

Include: - Lead capture from forms and calls where supported. - CRM
pipeline design. - Automated acknowledgement. - Follow-up reminders and
sequences. - Lead assignment and ownership. - Quote status and booking
outcome tracking. - Lost-lead reasons. - Consent-aware SMS/email
communication.

Clearly state which CRM integrations are supported. Do not claim a
native integration until implemented and tested.

## 5.8 Case studies (`/case-studies`)

Listing page: - Intro. - Filter by business type or service, if there
are enough entries. - Cards with approved outcomes. - CTA.

Detail page: 1. Client overview. 2. Starting situation. 3. Business
goals. 4. Diagnosis. 5. Strategy. 6. Implementation. 7. Timeline. 8.
Results and measurement method. 9. Client quote, if approved. 10.
Lessons and next steps. 11. CTA.

Each numerical result must have a source, date range, definition, and
client approval. Clearly distinguish leads from qualified leads,
bookings, completed trips, and revenue.

## 5.9 About (`/about`)

Include: - Luxy Miles origin and mission. - Why the agency focuses on
ground transportation. - Team profiles with real names and approved
photographs. - Values: transparency, industry understanding, responsible
growth, communication. - Working principles. - CTA.

Do not invent a founder biography, team size, years of experience,
office address, or company history. Use editable content fields and hide
incomplete sections.

## 5.10 Insights (`/insights`)

Content categories: - Google Ads and PPC. - SEO and local search. -
Website conversion. - Lead follow-up and sales. - Fleet economics and
profitability. - Corporate and airport bookings. - Party bus and group
transportation. - Industry interviews.

Listing requirements: - Search/filter by category. - Featured article. -
Paginated or "load more" listing. - Publish date and reading time. -
Responsive card layout.

Article requirements: - One clear H1. - Author and publish date. - Table
of contents for long articles. - Readable typography. - Related
articles. - Social sharing metadata. - Article schema where
appropriate. - CTA at the end. - Sources and factual claims checked
before publication.

## 5.11 Contact (`/contact`)

Include: - Clear invitation to discuss growth. - Phone and email, if
supplied. - Office/service region, if approved. - Strategy-call or
enquiry form. - Response-time expectation only if the team can meet
it. - Privacy notice near submission. - Confirmation state and thank-you
route.

### Enquiry form fields

Required: - Full name. - Business name. - Work email. - Business
website, if available. - Business type. - Primary service area. - Main
growth challenge. - Consent to be contacted.

Optional: - Phone. - Current monthly advertising spend range. - Fleet
size. - Services of interest. - Additional context.

Do not request sensitive personal information.

Form behavior: - Client-side validation for usability. - Server-side
validation as the source of truth. - Clear field-level error messages. -
Submit loading state. - Success state only after the server confirms
receipt. - Spam protection (honeypot and rate limiting; add CAPTCHA only
if needed). - Preserve entered values on recoverable errors. -
Accessible labels and keyboard operation.

------------------------------------------------------------------------

## 6. Conversion and UX requirements

### 6.1 Site-wide conversion system

-   A clear primary CTA in the header.
-   Contextual CTA on each service page.
-   Final CTA on long pages.
-   Click-to-call link where a staffed number exists.
-   Contact details in footer.
-   Forms that ask only for information needed to qualify and respond.
-   No fake urgency, fake countdowns, or deceptive popups.

### 6.2 Lead quality

The enquiry workflow should help Luxy Miles understand: - Type of
transportation business. - Geographic market. - Fleet size or operating
scale. - Current acquisition channels. - Approximate ad spend range, if
relevant. - Primary challenge. - Desired outcome.

Keep the initial form short enough to complete on mobile. Additional
qualification can happen during the consultation.

### 6.3 Analytics events

Implement consent-aware analytics events: - `cta_click` -
`phone_click` - `email_click` - `contact_form_start` -
`contact_form_submit` - `contact_form_success` - `contact_form_error` -
`newsletter_signup` - `case_study_view` - `service_page_view` -
`outbound_link_click`

Event properties should not include personal data, email addresses,
phone numbers, or form text.

Track actual lead submission separately from qualified lead and booked
engagement. Do not count button clicks as completed leads.

------------------------------------------------------------------------

## 7. Technical stack

### 7.1 Required stack

-   **Framework:** Next.js App Router, current stable release at project
    setup.
-   **Language:** TypeScript with strict mode.
-   **Runtime:** Node.js LTS supported by the selected Next.js version.
-   **Styling:** Tailwind CSS.
-   **UI primitives:** shadcn/ui where useful; customize to Luxy Miles
    design system.
-   **Icons:** Lucide React.
-   **Animation:** CSS transitions and Framer Motion only where needed.
-   **Forms:** React Hook Form + Zod, or an equivalent typed form
    approach.
-   **Content:** MDX for a small editorial site, or a headless CMS if
    nontechnical staff need frequent publishing.
-   **Database:** PostgreSQL if storing leads/content beyond an email
    notification.
-   **ORM:** Prisma or Drizzle, selected once and used consistently.
-   **Email:** Resend, Postmark, or another verified transactional email
    provider.
-   **Hosting:** Vercel or an equivalent Next.js-compatible platform.
-   **Analytics:** GA4 and/or privacy-friendly analytics, configured
    with consent requirements.
-   **Error monitoring:** Sentry or equivalent.
-   **Testing:** Vitest/Jest for unit tests, Playwright for end-to-end
    tests.

Do not install every optional tool by default. Keep the implementation
lean.

### 7.2 Suggested dependencies

Core: - `next` - `react` - `react-dom` - `typescript` - `tailwindcss` -
`lucide-react` - `zod` - `react-hook-form` - `@hookform/resolvers`

Optional: - `framer-motion` - `@vercel/analytics` -
`@vercel/speed-insights` - `@prisma/client` and `prisma`, or Drizzle
packages - `resend` - `@sentry/nextjs` - `next-mdx-remote` or a suitable
MDX/content layer

Use compatible versions at implementation time and commit the lockfile.

### 7.3 Rendering strategy

-   Use Server Components by default.
-   Use Client Components only for interactive behavior.
-   Use static generation for stable marketing pages and published
    articles.
-   Use dynamic rendering for form submissions and genuinely dynamic
    content.
-   Revalidate CMS content when published or updated.
-   Use `next/image` for optimized images.
-   Use `next/font` for fonts.
-   Avoid shipping large animation or UI libraries for simple effects.

------------------------------------------------------------------------

## 8. Suggested project structure

``` text
luxy-miles/
├── public/
│   ├── images/
│   ├── icons/
│   └── og/
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── page.tsx
│   │   │   ├── services/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── google-ads/page.tsx
│   │   │   │   ├── limo-seo/page.tsx
│   │   │   │   ├── website-design/page.tsx
│   │   │   │   ├── local-seo/page.tsx
│   │   │   │   └── lead-automation/page.tsx
│   │   │   ├── case-studies/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── insights/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   └── thank-you/page.tsx
│   │   ├── api/
│   │   │   └── contact/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── mobile-nav.tsx
│   │   │   └── footer.tsx
│   │   ├── sections/
│   │   │   ├── hero.tsx
│   │   │   ├── trust-strip.tsx
│   │   │   ├── services-grid.tsx
│   │   │   ├── process.tsx
│   │   │   ├── case-study-grid.tsx
│   │   │   ├── testimonial-grid.tsx
│   │   │   ├── insights-grid.tsx
│   │   │   └── final-cta.tsx
│   │   ├── forms/
│   │   │   └── contact-form.tsx
│   │   ├── cards/
│   │   └── ui/
│   ├── content/
│   │   ├── insights/
│   │   ├── case-studies/
│   │   └── site.ts
│   ├── lib/
│   │   ├── config.ts
│   │   ├── metadata.ts
│   │   ├── validation.ts
│   │   ├── email.ts
│   │   ├── analytics.ts
│   │   └── utils.ts
│   ├── server/
│   │   └── leads.ts
│   └── types/
│       └── content.ts
├── tests/
│   ├── unit/
│   └── e2e/
├── .env.example
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

The structure is a recommended starting point. Adjust route groups and
content infrastructure to the final CMS decision.

------------------------------------------------------------------------

## 9. Content model

### 9.1 Site settings

``` ts
type SiteSettings = {
  brandName: "Luxy Miles";
  tagline: string;
  siteUrl: string;
  contactEmail: string;
  phone?: string;
  bookingCallUrl?: string;
  socialLinks?: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
};
```

Populate contact details from the business owner. Do not use invented
addresses or phone numbers.

### 9.2 Service

``` ts
type Service = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
};
```

### 9.3 Case study

``` ts
type CaseStudy = {
  title: string;
  slug: string;
  clientName?: string;
  anonymousLabel?: string;
  industry: string;
  market?: string;
  challenge: string;
  strategy: string[];
  implementation: string[];
  results: {
    label: string;
    value: string;
    definition: string;
    period: string;
    verified: boolean;
  }[];
  testimonial?: string;
  attribution?: string;
  image?: string;
  publishedAt: string;
  permissionToPublish: boolean;
};
```

Only publish a case study when `permissionToPublish` is true and all
results have been checked.

### 9.4 Article

``` ts
type Article = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  coverImage?: string;
  seoTitle: string;
  seoDescription: string;
  draft: boolean;
};
```

------------------------------------------------------------------------

## 10. Lead capture and backend

### 10.1 Contact endpoint

Create `POST /api/contact`.

Request schema (example):

``` ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  businessName: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(254),
  website: z.string().url().optional().or(z.literal("")),
  phone: z.string().max(40).optional(),
  businessType: z.enum([
    "limousine",
    "black-car",
    "party-bus",
    "sprinter",
    "minibus",
    "motorcoach",
    "other"
  ]),
  serviceArea: z.string().trim().min(2).max(150),
  monthlyAdSpend: z.string().optional(),
  fleetSize: z.string().optional(),
  interests: z.array(z.string()).max(10).optional(),
  challenge: z.string().trim().min(10).max(3000),
  consent: z.literal(true),
  websiteCompany: z.string().optional() // honeypot; must remain empty
});
```

The exact fields can be adapted to the approved form design. Validate
again on the server.

### 10.2 Server behavior

1.  Parse and validate the request.
2.  Reject invalid or spam submissions.
3.  Apply rate limiting.
4.  Store the lead in a database or approved CRM, if configured.
5.  Send an internal notification to the configured Luxy Miles inbox.
6.  Send a concise acknowledgement to the prospect, if consent and email
    configuration permit.
7.  Return a success response only after the required
    persistence/notification operation succeeds.
8.  Log errors without logging sensitive form values.

Use environment variables for all credentials. Never expose API keys in
client-side code.

### 10.3 Lead storage (if database is enabled)

Suggested fields: - `id` - `createdAt` - `name` - `businessName` -
`email` - `phone` - `website` - `businessType` - `serviceArea` -
`monthlyAdSpend` - `fleetSize` - `interests` - `challenge` -
`consentAt` - `sourcePath` - `utmSource` - `utmMedium` - `utmCampaign` -
`status`

Restrict access to lead records. Define retention and deletion
procedures.

### 10.4 Environment variables

Example `.env.example`:

``` bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
RESEND_API_KEY=
DATABASE_URL=
NEXT_PUBLIC_GA_ID=
SENTRY_DSN=
```

Only include variables for services actually selected. Keep `.env.local`
out of version control.

------------------------------------------------------------------------

## 11. SEO and discoverability

### 11.1 Technical SEO

-   Unique title and meta description for every indexable page.
-   One clear H1 per page.
-   Logical H2/H3 hierarchy.
-   Canonical URLs.
-   XML sitemap.
-   `robots.txt`.
-   Open Graph and social metadata.
-   Descriptive image alt text.
-   Internal links between services, articles, and case studies.
-   Correct 301 redirects when slugs change.
-   No accidental indexing of staging, admin, or thank-you pages.
-   Search Console and Bing Webmaster Tools setup.
-   HTTPS everywhere.

### 11.2 Structured data

Use JSON-LD only where accurate: - `Organization` - `WebSite` -
`Service` - `Article` / `BlogPosting` - `BreadcrumbList` - `Person` for
real authors, if appropriate

Do not add fake reviews, ratings, addresses, or local-business details.
Luxy Miles is an agency; do not mark it up as a limousine operator
unless it actually provides transportation services.

### 11.3 Keyword themes

Research actual search demand and target markets before final keyword
mapping. Initial topic clusters:

-   limo marketing agency
-   limousine company marketing
-   marketing for black car services
-   limo Google Ads management
-   limo SEO services
-   limousine website design
-   party bus marketing
-   chauffeur service marketing
-   airport car service advertising
-   ground transportation lead generation

Do not force every phrase onto every page. Map one primary intent to
each page and use natural related language.

### 11.4 Content strategy

Suggested initial editorial topics: 1. How to measure qualified leads
for a limousine company. 2. Google Ads structure for airport
transportation. 3. Why vehicle-level profitability matters in campaign
budgeting. 4. How fast follow-up affects limo quote conversion. 5. SEO
pages every established limo company should consider. 6. How to improve
a limousine website's mobile conversion rate. 7. How to generate repeat
corporate transportation enquiries. 8. Marketing considerations for
party-bus operators.

Every article should provide original, practical value and be reviewed
for factual accuracy.

------------------------------------------------------------------------

## 12. Performance, accessibility, and security

### 12.1 Performance targets

Aim for good Core Web Vitals on representative mobile devices: - LCP:
2.5 seconds or less. - INP: 200 ms or less. - CLS: 0.1 or less.

Implementation: - Optimize hero image size and format. - Use responsive
images. - Avoid unnecessary client-side JavaScript. - Lazy-load
below-the-fold imagery. - Reserve image dimensions to prevent layout
shift. - Avoid autoplay video with sound. - Use lightweight fonts and
limited font weights. - Monitor production performance.

### 12.2 Accessibility

Target WCAG 2.2 AA: - Semantic HTML. - Keyboard-operable navigation and
controls. - Visible focus indicators. - Sufficient color contrast. -
Labels and helpful error messages for forms. - Alt text for informative
imagery. - Captions/transcripts for meaningful video. - Reduced-motion
support. - Accessible dialogs and mobile navigation. - Do not convey
state by color alone.

### 12.3 Security and privacy

-   Server-side input validation.
-   Rate limiting and spam controls.
-   HTTPS.
-   Secure headers and a considered Content Security Policy.
-   No secrets in source control or client bundles.
-   Least-privilege access to CRM and database.
-   Safe handling of user-submitted text.
-   Privacy policy that matches actual analytics, cookies, CRM, and
    email practices.
-   Cookie/consent controls where legally required.
-   Do not send personal data to analytics tools.
-   Define data retention and deletion procedures.

------------------------------------------------------------------------

## 13. Design system and reusable components

Build reusable components rather than one-off page markup.

Required components: - `SiteHeader` - `MobileNavigation` -
`SiteFooter` - `PrimaryButton` - `SecondaryButton` - `SectionHeading` -
`Eyebrow` - `ServiceCard` - `CaseStudyCard` - `TestimonialCard` -
`ArticleCard` - `MetricItem` (only for verified metrics) -
`ProcessStep` - `FAQAccordion` - `ContactForm` - `NewsletterForm` (only
if enabled) - `CTASection` - `Breadcrumbs`

Define: - Color tokens. - Font families and type scale. - Spacing
scale. - Container widths. - Border radii. - Shadow levels. - Button
sizes and states. - Focus styles. - Breakpoints.

Keep layout widths consistent and use generous whitespace. Ensure cards
stack cleanly on narrow screens.

------------------------------------------------------------------------

## 14. Content and configuration rules

Create a central configuration file for: - Brand name. - Site URL. -
Contact email. - Phone number. - CTA destination. - Social links. -
Navigation. - Footer links.

Use placeholders during development, but make missing required business
data visible in a pre-launch checklist. Do not publish placeholder phone
numbers, fake testimonials, sample metrics, fake client logos, or
fictional team biographies.

Suggested initial hero copy is a direction, not final approved
legal/brand copy. Luxy Miles should review all public claims before
launch.

------------------------------------------------------------------------

## 15. Testing requirements

### 15.1 Unit tests

Test: - Zod validation. - URL and metadata helpers. - Content
filtering. - Form data normalization. - Analytics event payloads (ensure
no personal data).

### 15.2 Integration tests

Test: - Contact API valid submission. - Invalid email and missing
required fields. - Honeypot rejection. - Rate-limit behavior. - Email
provider failure. - Database/CRM failure. - No false success response on
failed submission.

### 15.3 End-to-end tests (Playwright)

Test: - Homepage loads. - Desktop navigation works. - Mobile menu opens,
closes, and supports keyboard navigation. - All primary CTAs lead to the
intended destination. - Service pages render. - Case study links work. -
Article pages render. - Contact form validation works. - Successful form
submission reaches thank-you state. - Error states are understandable. -
Footer links and legal pages work. - 404 page is helpful.

### 15.4 Quality gates

Before production: - `tsc --noEmit` passes. - Lint passes. - Unit and
integration tests pass. - Playwright critical flows pass. - No broken
internal links. - No console errors on core routes. - Metadata and
sitemap validated. - Mobile and desktop QA complete. - Accessibility
review complete. - Production form delivery verified.

------------------------------------------------------------------------

## 16. Deployment and operations

### 16.1 Environments

-   Local development.
-   Preview/staging.
-   Production.

Use separate environment variables and service credentials per
environment.

### 16.2 Deployment checklist

1.  Connect repository to hosting.
2.  Configure production domain and DNS.
3.  Configure HTTPS.
4.  Add environment variables.
5.  Configure email sending domain and verify sender.
6.  Configure database/CRM if used.
7.  Configure analytics and consent.
8.  Add Search Console and Bing Webmaster verification.
9.  Submit sitemap.
10. Test real contact submission.
11. Verify redirects and 404 behavior.
12. Run Lighthouse and accessibility checks.
13. Confirm backup/retention policy for lead data.
14. Confirm monitoring and error alerts.

### 16.3 Ongoing operations

-   Keep dependencies patched.
-   Review failed form submissions and delivery alerts.
-   Review analytics for actual lead outcomes.
-   Publish useful insights consistently.
-   Refresh outdated service information.
-   Review case study permissions and proof.
-   Monitor performance and search indexing.

------------------------------------------------------------------------

## 17. Implementation phases

### Phase 1 --- Foundation (P0)

-   Create Next.js App Router project with TypeScript.
-   Configure Tailwind and design tokens.
-   Build header, footer, buttons, containers, and typography.
-   Implement homepage.
-   Implement services overview.
-   Implement about and contact.
-   Add metadata, sitemap, robots, and legal pages.
-   Implement contact form and server endpoint.
-   Deploy preview environment.

### Phase 2 --- Trust and content (P1)

-   Build service detail pages.
-   Build case-study listing and detail templates.
-   Add testimonials only when approved.
-   Build Insights listing and article templates.
-   Add CMS or MDX publishing workflow.
-   Add structured data and related-content links.

### Phase 3 --- Measurement and optimization (P1)

-   Add consent-aware analytics.
-   Configure conversion events.
-   Add CRM integration if selected.
-   Add lead status and qualification reporting.
-   Run performance, accessibility, and SEO audits.
-   Improve copy and page conversion based on real data.

### Phase 4 --- Advanced capabilities (P2)

-   Newsletter automation.
-   Downloadable guides/resources.
-   Webinar or video library.
-   Client portal or reporting dashboard, only if justified.
-   Additional language support, if the business serves multilingual
    markets.
-   More advanced CRM and ad-platform integrations.

------------------------------------------------------------------------

## 18. Acceptance criteria

The website is ready for launch when:

-   [ ] The site clearly positions Luxy Miles as a marketing agency for
    ground transportation operators.
-   [ ] The homepage explains audience, value, services, and next step
    in the first screen.
-   [ ] Desktop and mobile navigation work.
-   [ ] Every required P0 route exists and is complete.
-   [ ] Every CTA points to a working action.
-   [ ] Contact form validates on client and server.
-   [ ] Form submission is delivered to the configured recipient or CRM.
-   [ ] Failed submissions never display a false success state.
-   [ ] No invented statistics, reviews, logos, client names, or
    credentials are published.
-   [ ] Service pages explain deliverables and realistic outcomes.
-   [ ] Case studies are permissioned and evidence-backed.
-   [ ] Metadata, canonical URLs, sitemap, and robots are configured.
-   [ ] Images are optimized and have appropriate alt text.
-   [ ] Keyboard and screen-reader basics are tested.
-   [ ] Core Web Vitals are measured and performance issues addressed.
-   [ ] Privacy and terms reflect actual data practices.
-   [ ] Production domain, HTTPS, monitoring, and email delivery are
    verified.

------------------------------------------------------------------------

## 19. Business information required before launch

The developer should not invent these values. Collect them from the Luxy
Miles owner:

1.  Official logo and brand assets.
2.  Final brand colors and typography approval.
3.  Company description and approved positioning.
4.  Founder/team biographies and photos.
5.  Primary markets and service regions.
6.  Services actually delivered today.
7.  Phone number and monitored email address.
8.  Strategy-call booking URL, if used.
9.  Verified case studies and client permissions.
10. Genuine testimonials and permissions.
11. Verified performance metrics and their definitions.
12. Social media URLs.
13. Preferred CRM and email provider.
14. Analytics and cookie-consent requirements.
15. Privacy policy and terms reviewed for the operating jurisdiction.
16. Whether pricing should be public, quote-based, or omitted.
17. Whether Luxy Miles offers an audit, consultation, or another lead
    magnet.

------------------------------------------------------------------------

## 20. Final implementation instruction for the developer

Build **Luxy Miles as a premium, specialist marketing agency website for
limousine and ground-transportation businesses**, not as a ride-booking
marketplace.

Use the reference site's business strategy as inspiration: industry
specialization, measurable growth, service clarity, case-study
storytelling, operator education, and repeated consultation CTAs. Create
an original Luxy Miles brand and original content.

Prioritize a fast, polished homepage and a fully functioning
lead-generation path before adding advanced features. Use Next.js App
Router, TypeScript, reusable components, server-side form validation,
accessible responsive layouts, and technical SEO from the beginning.

Do not ship fake metrics, placeholder testimonials, fictional clients,
unverified claims, or nonfunctional controls. Where business information
is missing, use clearly marked content placeholders in development and
keep those sections unpublished until approved.
