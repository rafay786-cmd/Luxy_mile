# Font revamp: Montserrat across the whole site (Next.js)

## Goal
Replace every existing font on the site with **Montserrat**, matching the Luxy Miles logo, and apply one consistent type scale. Change typography only. Do not change colors, copy, layout structure or behavior.

## 1. Audit first
Note the Next.js router and Tailwind version, then find all current font usage.

```bash
cat package.json
ls app pages src/app src/pages 2>/dev/null
grep -rnE "next/font|@next/font|fonts\.googleapis|fonts\.gstatic|@font-face|font-family|fontFamily|font-(sans|serif|mono)|font-\[" . \
  --exclude-dir={node_modules,.next,.git,out,build}
```

List what you find before editing. Leave icon fonts and code/monospace fonts as they are.

## 2. Load the font once
Use `next/font/google`. It self-hosts the font, so no `<link>` tags are needed. Montserrat is a variable font, so every weight is available.

Create `lib/fonts.ts` (or `src/lib/fonts.ts`; use `.js` if the project has no TypeScript):

```ts
import { Montserrat } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});
```

### App Router: `app/layout.tsx`
Add to the existing layout. Keep its other classes, providers and metadata.

```tsx
import { montserrat } from "@/lib/fonts";

<html lang="en" className={montserrat.variable}>
```

### Pages Router: `pages/_app.tsx`
```tsx
import type { AppProps } from "next/app";
import { montserrat } from "@/lib/fonts";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root { --font-montserrat: ${montserrat.style.fontFamily}; }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
```

If `@/` is not configured, use a relative import.

## 3. Make it the default

### Tailwind v4 (global CSS)
```css
@theme inline {
  --font-sans: var(--font-montserrat), ui-sans-serif, system-ui, sans-serif;
  --font-heading: var(--font-montserrat), ui-sans-serif, system-ui, sans-serif;
}
```

### Tailwind v3 (`tailwind.config`)
```js
theme: {
  extend: {
    fontFamily: {
      sans: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
      heading: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
    },
  },
},
```

## 4. Type scale (global CSS)
With Tailwind, put this inside `@layer base` so utility classes can still override it. Without Tailwind, add it as written.

```css
body {
  font-family: var(--font-montserrat), system-ui, sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.65;
}

button, input, select, textarea { font-family: inherit; }

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-montserrat), system-ui, sans-serif;
  text-wrap: balance;
}

h1 { font-size: clamp(2rem, 1.4rem + 2.6vw, 3.5rem);   font-weight: 800; line-height: 1.12; letter-spacing: -0.01em; }
h2 { font-size: clamp(1.6rem, 1.25rem + 1.5vw, 2.5rem); font-weight: 700; line-height: 1.2;  letter-spacing: -0.005em; }
h3 { font-size: clamp(1.3rem, 1.15rem + 0.7vw, 1.75rem); font-weight: 700; line-height: 1.3; }
h4 { font-size: 1.25rem;  font-weight: 600; line-height: 1.4; }
h5 { font-size: 1.125rem; font-weight: 600; line-height: 1.45; }
h6 { font-size: 1rem;     font-weight: 600; line-height: 1.5; }
```

| Element | Weight | Notes |
|---|---|---|
| Body text | 400 | Minimum 16px |
| Navigation, links in menus | 500 | |
| Buttons, form labels | 600 | |
| Small uppercase eyebrow text | 600 | `letter-spacing: 0.12em`, 12–14px |
| Captions, helper text | 400 | Minimum 13px |

## 5. Remove the old fonts
- Delete old `next/font` imports, Google Fonts `<link>` and `@import` lines, and unused `@font-face` rules and font files.
- Replace hardcoded `font-family`, `fontFamily` and `font-[...]` values with the inherited font. Remove `font-serif` where it was used for headings.
- Check CSS Modules, styled-components, MUI or other theme files, and third-party widget overrides. For a UI library theme, set its `fontFamily` to `var(--font-montserrat)`.
- Remove per-component heading sizes or weights only where they fight the scale above.

## 6. Check layout
Montserrat is wider than many fonts, so text may wrap sooner. Check at 360px, 768px, 1280px and 1440px:

- Header navigation stays on one line on desktop
- Buttons and cards do not overflow or clip
- Hero headline wraps cleanly on mobile
- Forms, tables and the footer look correct

Fix problems with spacing or width first, not by shrinking body text.

## Done when
- [ ] `npm run build` passes
- [ ] The audit search shows no old font references
- [ ] DevTools shows Montserrat as the rendered font on headings, body, buttons and inputs
- [ ] No requests go to `fonts.googleapis.com` from the site's own code
- [ ] All main pages pass the layout check

Finish by listing the files changed and anything that still needs a human decision.
