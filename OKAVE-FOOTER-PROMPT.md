# OKAVE Footer Implementation Prompt

**Goal:** Implement the OKAVE Fitness Gym footer matching the existing design exactly, preserving layout, colors, typography (exact font), interactions, and the giant "OKAVE" wordmark watermark at the bottom. The other AI must use the **exact same font** (Archivo via `font-display` utility and Google Fonts link).

## 1. Project Context

- **Framework:** React 18 + Vite + TypeScript + Tailwind CSS v3 + framer-motion + react-router-dom v7
- **Current server:** Running at `http://localhost:5173` (or 5174 if 5173 is occupied)
- **Fonts already loaded in `index.html`:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```
- **Tailwind `fontFamily` config (`tailwind.config.js`):**
```js
fontFamily: {
  display: ['"Archivo"', 'system-ui', 'sans-serif'],
  body: ['"Inter"', 'system-ui', 'sans-serif'],
},
```
- **Body base class:** `bg-page font-body text-mist-50` (flips between dark/light themes via `color-scheme: dark`)

## 2. Critical Font Requirement

**Use Archivo exclusively via the `font-display` Tailwind utility for every display element. Do NOT use system fonts or any other font.**

The Google Fonts `<link>` **must** be present in `<head>` (the existing `index.html` already has it; if the other AI's project doesn't have it, add it). The `fontFamily.display` Tailwind config maps to `"Archivo"`.

### Elements that must use `font-display` (Archivo):

| Element | Existing Tailwind class | What to preserve |
|---------|------------------------|------------------|
| Big "OKAVE" wordmark (bottom) | `wordmark-ghost font-display select-none whitespace-nowrap text-center text-[19vw] font-normal uppercase leading-[0.8] tracking-[-0.005em] lg:text-[17rem]` | `font-display` + `font-normal` (Archivo weight 400; loaded weights 500-900, nearest will be 500) |
| Brand lockup "OKAVE" (large, font-extrabold) | `font-display text-lg font-extrabold tracking-[0.14em] text-heading` | `font-display` |
| Brand lockup "FITNESS GYM" (smaller, font-semibold) | `font-display text-[10px] font-semibold tracking-[0.3em] text-accent` | `font-display` |
| Column headings (h3 "Explore", "Memberships", "Visit Us") | `font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500` | `font-display` |
| Tagline "STRONGER EVERY DAY." | `font-display text-sm font-bold uppercase tracking-[0.22em] text-accent` | `font-display` |
| Body / paragraph text | `text-mist-400 text-sm leading-relaxed` / `text-mist-300 text-sm` | Use `font-body` (Inter) — **NOT** `font-display`. |

### Color/token mapping (from `index.css` / `tailwind.config.js`):

| CSS Variable | Dark Mode | Light Mode | Usage in Footer |
|-------------|-----------|------------|-----------------|
| `--panel` | `#141414` | `#efefeb` | `bg-panel` |
| `--line` | `rgba(255,255,255,0.1)` | `rgba(16,16,16,0.1)` | `border-line` |
| `--accent-text` | `#d8f34e` | `#6f8f00` | `text-accent` |
| `--mist-500` | `#75756f` | same | `text-mist-500` |
| `--mist-400` | `#a3a39e` | same | `text-mist-400` |
| `--mist-300` | `#d6d6d2` | same | `text-mist-300` |
| `--ink` | `#0A0A0A` | — | fixed dark surfaces |
| `wordmark-ghost` | `rgba(255,255,255,0.06)` | `rgba(16,16,16,0.06)` | `className="wordmark-ghost"` |
| html.light `.wordmark-ghost` | overrides to `rgba(16,16,16,0.06)` | — | handled by CSS |

**Other AI must ensure:** The Tailwind `wordmark-ghost` utility exists in the CSS (it's already in `index.css` at line 158). If the other AI's project doesn't have it, add:

```css
.wordmark-ghost {
  color: rgba(255, 255, 255, 0.06);
}
html.light .wordmark-ghost {
  color: rgba(16, 16, 16, 0.06);
}
```

## 3. Full Footer Structure (copy exact Tailwind classes)

```tsx
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Dumbbell, MapPin, Phone, Mail, Clock,
  Instagram, Facebook, ArrowUpRight,
} from 'lucide-react';
import { business } from '@/config/business';
import Reveal from '@/components/ui/Reveal';

const exploreLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/programmes', label: 'Training Programmes' },
  { to: '/personal-training', label: 'Personal Training' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="border-t border-line bg-panel">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

          {/* ==== Brand column ==== */}
          <Reveal>
            <div>
              <Link to="/" className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent">
                  <Dumbbell className="h-6 w-6 text-ink" />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-extrabold tracking-[0.14em] text-heading">OKAVE</span>
                  <span className="font-display text-[10px] font-semibold tracking-[0.3em] text-accent">FITNESS GYM</span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist-400">
                A modern, welcoming fitness destination in {business.location}. Health, strength, confidence and
                community — for every body, at every level.
              </p>
              <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.22em] text-accent">
                {business.tagline}
              </p>
              <div className="mt-6 flex gap-3">
                {business.social.instagram && (
                  <a
                    href={business.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-mist-300 transition-colors hover:border-accent hover:text-accent"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {business.social.facebook && (
                  <a
                    href={business.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-mist-300 transition-colors hover:border-accent hover:text-accent"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-mist-300 transition-colors hover:border-accent hover:text-accent"
                  aria-label="WhatsApp"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* ==== Explore nav ==== */}
          <Reveal delay={0.1}>
            <nav aria-label="Footer — explore">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500">Explore</h3>
              <ul className="mt-5 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1 text-sm text-mist-300 transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* ==== Memberships nav ==== */}
          <Reveal delay={0.15}>
            <nav aria-label="Footer — memberships">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500">Memberships</h3>
              <ul className="mt-5 space-y-3">
                {membershipPlans.map((plan) => (
                  <li key={plan.id}>
                    <Link
                      to={`/memberships?plan=${plan.id}#enquiry`}
                      className="group inline-flex items-center gap-1 text-sm text-mist-300 transition-colors hover:text-accent"
                    >
                      {plan.name}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/memberships#faq" className="text-sm text-mist-300 transition-colors hover:text-accent">
                    Membership FAQs
                  </Link>
                </li>
              </ul>
            </nav>
          </Reveal>

          {/* ==== Visit Us ==== */}
          <Reveal delay={0.2}>
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500">Visit Us</h3>
              <ul className="mt-5 space-y-4 text-sm text-mist-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    {business.location}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {business.contactNumber} <span className="text-xs text-mist-500">[to be confirmed]</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {business.email} <span className="text-xs text-mist-500">[to be confirmed]</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div className="space-y-1">
                    {business.openingHours.map((h) => (
                      <p key={h.days}>
                        <span className="text-mist-400">{h.days}:</span> {h.hours}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

        </div>
      </div>

      {/* ==== Giant OKAVE wordmark watermark ==== */}
      <div className="container-site mt-16 overflow-hidden" aria-hidden>
        <motion.p
          initial={{ y: reduce ? '0%' : '60%', opacity: reduce ? 1 : 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="wordmark-ghost font-display select-none whitespace-nowrap text-center text-[19vw] font-normal uppercase leading-[0.8] tracking-[-0.005em] lg:text-[17rem]"
        >
          OKAVE
        </motion.p>
      </div>

      {/* ==== Bottom copyright bar ==== */}
      <div className="border-t border-line">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p className="font-display font-semibold uppercase tracking-[0.22em] text-mist-400">
            {business.tagline} <span className="text-accent">•</span> {business.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
```

## 4. Key Implementation Details for the Other AI

### a) Dependencies (already in `package.json`)
- `react-router-dom` → `<Link>`
- `framer-motion` → `motion`, `useReducedMotion`
- `lucide-react` → `Dumbbell`, `MapPin`, `Phone`, `Mail`, `Clock`, `Instagram`, `Facebook`, `ArrowUpRight`

### b) Google Fonts link
- Must have `<link rel="preconnect" href="https://fonts.googleapis.com" />` and `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />` plus the Archivo + Inter `<link href="...">` in `<head>`.
- If missing, add it to the HTML page's `<head>`.

### c) Tailwind config
- Ensure `fontFamily.display` = `['"Archivo"', 'system-ui', 'sans-serif']` and `fontFamily.body` = `['"Inter"', 'system-ui', 'sans-serif']`.
- Ensure `wordmark-ghost` CSS rule exists (add to `index.css` if absent).

### d) `business` config (`src/config/business.ts`)
- The structure is already defined; do NOT replace placeholder values (location, contactNumber, email, social URLs, openingHours). The footer references `business.location`, `business.contactNumber`, `business.email`, `business.mapsUrl`, `business.tagline`, `business.social.instagram` / `.facebook`. Keep these as variables — the other AI should NOT fill in real values, just preserve the structure with those classNames.

### e) Theme-awareness
- The footer uses `color-scheme: dark` in `index.css` and CSS variables that flip between dark and light themes.
- The `wordmark-ghost` color flips: `rgba(255,255,255,0.06)` in dark, `rgba(16,16,16,0.06)` in light (handled by the existing CSS at `index.css` lines 158-163).
- `bg-panel` flips: `#141414` dark, `#efefeb` light.
- `text-accent` flips: `#d8f34e` dark, `#6f8f00` light.
- Test by adding `class="light"` to `<html>` or using the ThemeToggle UI component.

### f) Reduced motion
- `useReducedMotion()` from framer-motion respects the user's reduced-motion preference. If enabled, the giant wordmark (`motion.p`) stays put (initial y: '0%', opacity: 1) instead of animating in from y: '60%', opacity: 0.

### g) The four-column grid layout
- `lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]` on the inner `<div>`.
- Column order (mobile-first, then lg):
  1. Brand column (~1.4fr) — contains the Dumbbell icon + OKAVE/FITNESS GYM lockup + description + tagline + social icons.
  2. Explore nav (~1fr) — column heading + list of pages.
  3. Memberships nav (~1fr) — column heading + list of membership plans + FAQs.
  4. Visit Us (~1.2fr) — column heading + location/phone/email/opening hours with icons.

### h) Interaction notes
- Each column uses `Reveal` from `./components/ui/Reveal.tsx` with increasing `delay` (0, 0.1, 0.15, 0.2) for sequential fade-in-up animation.
- Links in the Explore/Memberships columns use `group` + `group-hover:opacity-100` to reveal the `ArrowUpRight` icon on hover.
- The bottom wordmark uses `motion.p` with `whileInView` + `viewport={{ once: true }}` — scroll into view once and it animates from `y: 60%` to `y: 0` with the specified ease curve.
- The border-top `border-line` separates the footer content from the bottom copyright bar; `border-t border-line` on the footer.

## 5. What the Other AI Must NOT Do

- ❌ Do NOT replace placeholder business data (`business.location`, `business.contactNumber`, `business.email`, etc.). Keep them as-is referencing the config variables.
- ❌ Do NOT use a font other than Archivo for display elements. Enforce `font-display` everywhere a display font is used.
- ❌ Do NOT remove the Google Fonts `<link>` or the Tailwind `fontFamily` config.
- ❌ Do NOT change the color token classes (`text-accent`, `bg-panel`, `border-line`, `text-mist-*`, `wordmark-ghost`) — they must match the exact existing values.
- ❌ Do NOT omit any of the four columns, the Reveal wrappers, the motion wordmark animation, or the bottom copyright bar.

## 6. Verification

After implementation:
1. Run `npm run dev` and verify the footer renders identically on both dark and light themes.
2. Toggle the ThemeToggle (if present) or add `class="light"` to `<html>` and confirm colors flip correctly.
3. Scroll to confirm the giant OKAVE wordmark fades/in slides up as the user scrolls, and that it stays fixed/visible only once (viewport `once: true`).
4. Hover over "Explore" and "Memberships" list items to verify the ArrowUpRight icons appear.
5. Check reduced-motion preference: if the user has it enabled, the wordmark should not animate (framer-motion handles this via `useReducedMotion`).
6. Inspect that the `font-display` utility applies `Archivo` to all headline/body text — use the browser's dev tools → Computed → font-family should be `Archivo` (or the nearest loaded weight) for every element with `font-display`.

## 7. Size & Approval

This is a **small change** design doc (fits in a single prompt). The other AI should produce the exact `Footer.tsx` content above (or an equivalent functional component in their own framework) with the exact Tailwind classes, color tokens, font, and structure. Once the design is approved (by the human), they copy/paste the component, ensure the Google Fonts link and Tailwind config are present, and test as described.

---
*End of prompt.*