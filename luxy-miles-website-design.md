# Luxy Miles Website Design Guide

The site should feel like a premium editorial publication for ground transportation operators. Use pale blue surfaces, navy typography, bright editorial photography, and restrained mint accents. The homepage should make the audience, offer, and **Book a Strategy Call** action clear on the first screen.

This guide covers visual composition, responsive behavior, and interface states. Use the [website requirements](luxy-miles-website-requirements.md) for page order, navigation, required content, and engineering.

## Visual reference

The supplied screenshot uses a narrow header, a light split hero, a slim horizontal strip, a wide rounded photo banner, compact proof columns, a tinted card grid, horizontal editorial rows, and a dark footer. Bring that rhythm to Luxy Miles through the placements below.

| Reference pattern | Luxy Miles treatment |
| --- | --- |
| Slim header with a pill button | Wordmark on the left, primary navigation centered, strategy-call button on the right |
| Light hero with text beside a portrait | Benefit-led headline on pale blue beside a daylight airport portrait |
| Narrow horizontal strip | Approved proof or short qualitative trust statements |
| Full-width rounded photo feature | Positioning message on a navy panel beside a bright shuttle pickup scene, with a service link |
| Three compact proof columns | Approved testimonials in their own section, with optional small portraits |
| Tinted image-card section | Service cards grouped on a light blue background |
| Horizontal editorial rows | Insights previews with thumbnails, article details, and read links |
| Dark footer | Wordmark, navigation, service links, and contact details |

## Homepage composition

```text
DESKTOP WIREFRAME
┌──────────────────────────────────────────────────────────────┐
│ Luxy Miles               Main navigation       Strategy call │
├──────────────────────────────────────────────────────────────┤
│ Headline, copy and actions   │ Operator in an airport atrium │
├──────────────────────────────────────────────────────────────┤
│                      Compact trust strip                     │
├──────────────────────────────────────────────────────────────┤
│ Rounded photo banner with positioning message                │
├──────────────────────────────────────────────────────────────┤
│ Services       [Image card]     [Image card]    [Image card] │
│                [Image card]     [Image card]    [Image card] │
├──────────────────────────────────────────────────────────────┤
│ Discover          Build          Optimize          Scale     │
├──────────────────────────────────────────────────────────────┤
│ Case study previews or growth approach                       │
│ Why Luxy Miles                                               │
│ Approved testimonials                                        │
├──────────────────────────────────────────────────────────────┤
│ Insights       [Thumbnail]   Title and excerpt      Read →   │
│                [Thumbnail]   Title and excerpt      Read →   │
│                [Thumbnail]   Title and excerpt      Read →   │
├──────────────────────────────────────────────────────────────┤
│ Closing strategy-call invitation                             │
│ Dark footer                                                  │
└──────────────────────────────────────────────────────────────┘
```

| Section | Visual treatment |
| --- | --- |
| Header | White, about 72 px high on desktop and 64 px on mobile. Place the staffed phone link beside the primary CTA where space allows. Use a fine bottom border when the header becomes sticky. |
| Hero | Give the copy five grid columns and the photo seven. Set an industry eyebrow above a two- or three-line headline such as “More direct bookings for ground transportation operators.” Keep the copy short enough to show both **Book a Strategy Call** and **Explore Our Services** before the photo on mobile. Use a pale blue background and a 4:3 image crop. |
| Trust strip | Use a white band with fine top and bottom rules. Align up to four short items across desktop and wrap to two columns on mobile. Feature verified proof when available. Qualitative statements such as “Built around ground transportation” and “Clear reporting” fit the same layout. |
| Problem and positioning | Place a full-width, 24 px rounded photo banner within the page gutters. On desktop, place the pale blue headline and service link in a navy panel beside the sunlit shuttle photo. On mobile, place the navy panel below the photo. |
| Services overview | Use a light blue section with six white cards, three across on desktop and two across on tablet. Each card has a consistent 16:10 image, service title, brief operator benefit, and clear link to published service content. |
| How it works | Set Discover, Build, Optimize, and Scale in four equal columns on white, with a short description under each title. Use small icons where they help identify the steps. Stack the steps vertically on mobile. |
| Case study preview | Show up to three approved stories with a photo, client or approved descriptor, and a result paired with its measurement period. For launch without approved stories, use a single editorial panel titled “How we approach growth” with a photo beside the copy. |
| Why Luxy Miles | Pair a concise heading with a two-column list of practical differentiators and use fine dividers to keep the section visually light. |
| Testimonials | Use up to three columns with quotation, attribution, and optional approved portraits. Hide the section when approved feedback is unavailable. |
| Insights preview | Use three rows with a 4:3 thumbnail, category, date, reading time, title, excerpt, and read link. Stack the thumbnail above the copy on narrow screens. |
| Final CTA | Use a rounded pale blue panel with the heading and a brief explanation of what happens after an enquiry. Align the strategy-call button to the right on desktop and below the copy on mobile. |
| Footer | Use a full-width navy background with light headings, muted light links, and a thin divider above the legal links. Include active contact and social links as available. |

## Design system

### Color

| Token | Value | Application |
| --- | --- | --- |
| Navy | `#10243A` | Headings, primary buttons, footer, and feature panel |
| Pale blue | `#F6F9FC` | Hero, CTA panel, mobile menu, and contact page |
| Mint | `#BEE7C6` | Small brand details, icons, and accents on navy |
| Ice blue | `#EAF1F8` | Service and card-grid section backgrounds |
| White | `#FFFFFF` | Cards, form fields, and content sections |
| Slate | `#45586D` | Supporting text on light surfaces |
| Muted light | `#D4E0ED` | Supporting text and links on dark surfaces |
| Border | `#D7E2ED` | Decorative rules and card outlines |
| Control border | `#697E92` | Visible form field boundaries on light surfaces |
| Success | `#267A55` | Confirmation icons and text |
| Error | `#B42318` | Error icons, text, and field states |

Use navy for text on light surfaces. Keep mint to small accents and use dark green for focus outlines and secondary labels on light backgrounds.

### Typography

Use **Montserrat** for headings, body text, navigation, and form controls. Next.js serves the Latin variable font in normal and italic styles.

| Role | Size | Weight |
| --- | --- | --- |
| H1 | 32–56 px | 800 |
| H2 | 25.6–40 px | 700 |
| H3 and card titles | 20.8–28 px | 700 |
| H4–H6 | 16–20 px | 600 |
| Body | 16 px | 400 |
| Menu links | 14 px | 500 |
| Buttons and form labels | 13–14.4 px | 600 |
| Eyebrows | 12 px | 600 |
| Captions and helper text | 13 px or larger | 400 |

Keep article and legal text near 68 characters per line. Use uppercase with modest letter spacing for short category and industry labels.

### Layout and spacing

| Setting | Specification |
| --- | --- |
| Page container | 1,280 px maximum content width with 32 px desktop, 24 px tablet, and 20 px mobile gutters |
| Grid | 12 columns on desktop, 8 on tablet, and 4 on mobile |
| Breakpoints | Mobile below 640 px, tablet 640–1,023 px, desktop from 1,024 px |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 80, 96 px |
| Section spacing | 80–96 px desktop and 48–64 px mobile |
| Radius | 12 px for fields and thumbnails, 16 px for cards, 24 px for feature panels, full pill radius for CTAs |
| Elevation | Flat surfaces by default. Use a soft shadow for opened navigation and layered controls. |

At narrower desktop widths, move the header to its compact menu layout when the wordmark, navigation, and CTA can no longer fit comfortably. Preserve the same content order on mobile so the reading and keyboard sequences follow the visual design.

## Interior page layouts

| Template | Visual treatment |
| --- | --- |
| Services overview | Short pale blue intro with a two-column composition, followed by the light blue service grid. Use an ordered sequence for the engagement process, a narrow accordion for FAQs, and the shared CTA panel. |
| Service detail | Show breadcrumbs, service heading, short introduction, and contextual CTA beside one editorial image. Group deliverables into scannable sections and use the shared CTA at the close. |
| Case study library | Use a restrained intro and a responsive card grid. When filters are useful, place them above the grid with clear selected states. |
| Case study detail | Use an editorial hero with client context, followed by a readable story column. Place verified figures in a dedicated results panel with definitions and measurement dates beside their values. |
| About | Use a pale blue split intro with workplace imagery. Present team members in a portrait grid when approved photos and bios are available. |
| Insights library | Lead with a featured story, then category controls and responsive article cards. Keep dates and reading times consistently placed. |
| Article detail | Use a narrow editorial column for the heading, byline, cover image, and body. Show a side table of contents on wide layouts when needed and an inline version on mobile. |
| Contact | Use a two-column layout with an introduction and approved contact details on the left and a white form panel on the right. Stack the introduction above the form on mobile. |
| Thank-you, legal, and 404 | Use the shared header and footer with a restrained single-column layout. Give confirmation pages one clear onward link and use a readable text column for legal content. |

## Components and interaction

- **Buttons.** Use navy with pale blue text for the primary 48 px pill. Use a cool-gray outline for secondary actions and underline inline links. On hover, shift the primary fill to a lighter navy and tint the secondary fill ice blue. Use an inset edge for the pressed state and an offset outline for keyboard focus. Use subdued gray for disabled buttons and pair a loading indicator with a text label for pending actions. Keep touch targets at least 44 × 44 px.
- **Navigation.** Give the current page a clear visual indicator. Use an accessible Services dropdown on desktop and a labeled menu panel on mobile. Keep focus inside the open mobile panel, close it with Escape or route navigation, and return focus to the trigger when dismissed.
- **Cards and filters.** Use readable text links and visible keyboard focus. Service, case study, and article cards share spacing and radius. Give selected filters a visible marker and expose their state to assistive technology.
- **Forms.** Put persistent labels above fields, identify optional inputs, and keep the privacy notice beside consent and submission. Keep qualification fields in an optional disclosure so the initial form stays short. Show inline errors, preserve entered values on recoverable failures, and show the thank-you state after confirmed receipt.
- **Accordions and focus.** Use a full-width question button with a chevron and an accessible expanded state. Offset focus outlines so they remain visible against light, dark, and photographic surfaces.
- **Motion.** Use 150–200 ms transitions for controls. Keep content visible at rest and remove nonessential movement for reduced-motion preferences.

## Photography and launch assets

- **Hero.** Use a daylight editorial portrait in a visible transportation setting. Plan both desktop and mobile crops around the person as the focal point.
- **Feature banner.** Use a sunlit shuttle pickup alongside a solid navy panel. Keep the headline as live text in the panel.
- **Cards.** Use consistent crops and cool daylight grading across a mix of workplaces, people, and places. Use broad sector imagery for service cards and approved subject-specific photography for case studies and team pages.
- **Production inputs.** Use the approved wordmark, licensed photos, verified proof, current contact details, and a configured strategy-call destination. The palette, font pairing, and example hero headline are proposed design choices for brand review.

### Generated photography

The built-in ImageGen tool generated the eight illustrative photos in [public/images/bright](public/images/bright). The prompts below record the scenes used in the current theme.

<details>
<summary>ImageGen prompts</summary>

- **terminal-hero.webp** — Landscape 4:3 hero editorial photograph for a premium ground transportation marketing agency. In a sun-filled modern airport atrium, a confident female transportation operations manager with naturally curly dark hair in a tailored navy jacket smiles in conversation on a smartphone, posed naturally toward the right side of the image, another traveler softly out of focus far behind. Bright blue-tinted glass, pale stone, a few hints of mint in distant furnishings and reflections, clean directional morning light, authentic skin and cloth texture, crisp architecture. Medium waist-up portrait with space around her head. No vehicles in frame, no text, no lettering, no logos. Photorealistic travel-business magazine photography, bright rather than moody.
- **shuttle-feature.webp** — Wide panoramic editorial photograph for a ground transportation agency website banner. On the right half, a neatly dressed driver in a navy jacket welcomes two business travelers with rolling carry-ons beside the open sliding door of a modern white passenger shuttle outside a bright contemporary hotel. On the left half, simple pale blue glass and stone architecture with little detail, space for a website text overlay applied separately. Calm sunny morning, fresh cool whites and faint mint landscaping, candid natural gestures and real skin texture. Photorealistic, airily lit travel publication. No words, no vehicle branding, no large black car, no typography.
- **airport-arrivals.webp** — Horizontal editorial photograph, eye-level view of a modern airport arrivals pavilion through spacious pale-blue glass and white steel arches. A few travelers with carry-on bags cross the foreground, and the distant shape of a parked airplane through glass hints at the location. Bright morning and clean subtle cool tones, navy luggage and a touch of green in an indoor planter. Strong geometry, ordinary candid human scale, no visible cars or ground vehicles, no written signage, no logos. Real travel-business photography with a 16:9 card-safe crop.
- **hotel-concierge.webp** — Horizontal photorealistic magazine photograph in a sun-washed modern hotel entrance. Curved pale limestone canopy and glass, a concierge in an ink navy uniform helps a guest with a mint-colored carry-on, the scene mostly about the architecture and interaction. Fruity green planting, silvery blue reflections under diffuse bright daytime. Practical hospitality editorial, lightly candid photographic texture, no readable signs or logos, no vehicles. Compose for a wide 16:9 website card.
- **design-desk.webp** — Horizontal editorial still life viewed at a gentle top-down angle for a website design service card. A silver laptop with an abstract cool-blue website layout on screen, a folded mint paper swatch, white ceramic cup and a navy pencil on a pale blue desk next to a sunny studio window. Clear airy spring daylight, real material texture, concise visual composition, screen has only abstract layout blocks and no legible words. No people, no cars, no logos. 16:9 safe crop, photorealistic magazine image.
- **city-morning.webp** — Horizontal landscape editorial photograph of a contemporary city neighborhood on a clear bright morning, slightly raised wide view. A compact silver passenger van passes a tree-lined street with pale modern storefronts, a bicycle and small pedestrians, one mint-green awning with no signs. Buildings and everyday street texture are the main story; van takes up only a small part of the frame. Pale blue sky and clean natural cool color grade, photorealistic, no storefront text, plates unreadable, no logos, 16:9 crop.
- **dispatch-team.webp** — Horizontal close editorial photograph of a transportation dispatch coordinator at a modern office desk in bright window daylight, a younger male professional with dark skin in a light blue Oxford shirt listening through a discreet headset and jotting a note, partial crop of a monitor in foreground. Clear navy, pale blue and faint mint plant tones, subtle human texture, candid concentration. No visible vehicles, no readable words, no logos; professional but human premium business photography, 16:9 website crop.
- **guest-feedback.webp** — Horizontal editorial photograph from a chic daylight hospitality lobby, close crop of an older female customer with short silver hair laughing warmly in conversation with a staff member, her hands relaxed on a small pale table, a mint upholstered chair and pale glass behind them. Bright balanced cool daylight, navy fabric accents, natural expression and skin detail, premium service-business photography. No vehicles, no phones or screens, no legible text, no logos, compose for a 16:9 website card.

</details>

### Editorial illustrations

Navy and mint line drawings accompany the site’s photography. The homepage pairs a terminal watermark with a route sketch in the process section. Interior introductions use a subject-specific drawing or a soft watermark alongside photography, and the contact page uses the dispatch sketch. The footer repeats the route in mint.

An illustrated report accompanies the growth and case study sections. A city corner appears on About and the missing-page screen. The enquiry follow-up page uses an envelope and paper plane.

The built-in ImageGen tool generated the seven transparent illustrations in [public/illustrations](public/illustrations).

<details>
<summary>Additional illustration prompts</summary>

- **measurement-study.webp** — Create a single freestanding editorial ink illustration for a premium transportation marketing website, genuinely transparent background. Draw an analyst's simple paper report at an angled view with a smooth rising line and a few faint grid marks, a practical round magnifying glass resting over the page, and a short mint-green pencil beside it. No readable lettering, metrics, numbers, interface labels or ticks that resemble actual measurements. Use navy #10243A for the technical-pen linework and a little pale mint #BEE7C6 for restrained accents. Open, confident linework like a hand-drawn architecture publication, lightly varied medium strokes legible at 220px, realistic objects, visually quiet composition. Ink and sparse mint marks on real transparent alpha, no paper backdrop, background fill, border or drop shadow. Landscape horizontal spot art, complete isolated silhouette, clean transparent margins.
- **city-corner-study.webp** — A single isolated transparent-alpha spot drawing for a premium ground transportation website. Draw a lively but restrained city corner at sidewalk level: two low modern buildings, a softly curving street corner with a crosswalk in perspective, a small tree, and a minimal unlettered street marker. No cars and no big airport terminal, give the city architecture and road markings the main visual focus. A confident technical pen architect's sketch, thin-to-medium lines, airy open framework, sparse tiny mint canopy and foliage details. Palette only navy #10243A and a light touch of mint #BEE7C6, with transparent gaps and genuine alpha. No skyline backdrop, no white paper or solid background, no drop shadow, no text, no border. Landscape isolated spot illustration matching a refined editorial site.
- **envelope-study.webp** — Draw one isolated editorial spot illustration on genuine transparent alpha. A neat sealed envelope in three-quarter view sits below a small folded paper airplane, linked visually by a short graceful dotted flight trail with one curve. The objects should read immediately when the artwork is only 170 pixels wide, with very few lines and plenty of negative space. Technical pen style with unusual but realistic folds and subtle variation in stroke, navy #10243A ink and a few pale mint #BEE7C6 accents on a fold and envelope flap. Open negative space is transparent, no full white card background, no opacity texture behind the drawing, no words, signs, logo, number, frame, shadows or added props. Landscape ratio and a clean even margin around one balanced spot illustration.

</details>

<details>
<summary>Illustration prompts</summary>

- **route-study.webp** — A single editorial spot drawing for the luxury ground transportation industry, genuine transparent background. Bird's-eye architectural ink sketch of an elegantly curving divided roadway with two graceful arcs, an understated dashed center line, two small wayfinding pin silhouettes and a few lightweight contour curves. Make the S-curve the readable central form, with abundant negative space between strokes. Restrained spot palette deep navy blue #10243A and pale mint green #BEE7C6 only. Refined technical-pen linework with smooth slightly drawn variations, medium stroke width for legibility when reduced, a few selective mint flat accents. Graphic on alpha, no paper, no texture behind it, no solid backdrop, no gradient, no drop shadow, no lettering or numbers, no vehicle, no frame or border. Wide landscape composition with a little clear margin on all sides. One finished illustration.
- **terminal-study.webp** — A single editorial spot drawing for a premium transportation marketing website on genuine transparent alpha. Loose architectural perspective illustration of a modern airport terminal drop-off canopy, with distinctive rhythmic pale mint and navy roof arches, bands of glazed windows and a few lightly drawn paving seams. Medium-weight precise pen lines with restrained architect-sketch texture, clean open shape and negative space, subtle pale mint #BEE7C6 patches and dark navy #10243A throughout. Keep the line construction airy, architectural and realistic, with the scene angled gently in perspective. No people or vehicles, no lettering or numbers, no paper or solid backdrop, no shadow, no frame. Wide landscape crop, isolated drawable silhouette with breathing room. One finished spot illustration.
- **dispatch-study.webp** — Transparent-background single editorial spot drawing for a sophisticated ground transportation agency. Compose a compact set of a dispatch headset, a small clipboard with three plain tick lines and an abstract route line on a folded map. Overlapping three-quarter angle, left-weighted composition forming an elegant compact silhouette. Refined navy technical pen strokes #10243A, thin-to-medium weight but readable when scaled down, selective subtle mint #BEE7C6 fills only, clear transparent gaps. Professional understated print editorial illustration, precise forms and a few pencil-like lines. No readable letters or numbers, no fake screen UI, no dropshadow, no white fill or backdrop, genuine alpha, ample transparent margins. Landscape horizontal illustration.
- **notebook-study.webp** — Single transparent-alpha editorial spot illustration for an upscale travel business publication. A slightly open field notebook with a small graceful road curve sketched on the pages, a dark navy fountain pen resting across the corner, and one restrained pale mint page tab. Architectural ink line drawing, medium-weight thoughtful consistent lines, airy silhouette, almost entirely open negative space. Deep navy #10243A and pale mint #BEE7C6 only. Top-down three-quarter diagonal artist's composition, landscape. No paper background, no solid white shapes, no backdrop, no shadow, no lettering or numbers, no border. One freestanding illustration ready to layer on a pale blue site.

</details>
