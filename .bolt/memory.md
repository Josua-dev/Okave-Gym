# Project memory

## Product intent & audience

- Multi-page (8 pages) marketing website for a gym/fitness facility: hero, facilities, programmes, trainers, pricing, location, contact/enquiry, CTA.
- Audience: prospective members browsing facilities, programmes, trainers, and prices; enquiry forms capture leads.
- Production-quality bar; SEO and mobile support in place.

## Brand personality & voice

- Bold, energetic, cinematic brand; bright lime signature accent over dark photography ("dark-chrome" aesthetic).
- Confident, direct copy; placeholder "to be confirmed" notices where content is pending.

## Visual design & UX direction

- Dark-first cinematic theme plus a light theme; toggle in top nav and mobile menu; preference persisted.
- Contrast handled via CSS variables: light mode swaps lime accent text (headings, eyebrows, prices, counters, feature numbers) to deep olive green for readability.
- Photo-backed surfaces (hero, page banners, final CTA, photo-overlay cards, image lightbox, transparent navbar) use a `dark-chrome` flag keeping bright lime + light text in both themes; buttons inside these sections keep white borders/light text in both themes.
- Navbar adapts on scroll (white logo/links over hero, theme-aware colors once background appears); theme-aware borders on toggle/menu/footer icons.
- Components: mobile menu with logo and hamburger, facility photo lightbox, theme-aware warning/placeholder notices (lime on dark, amber in light).
- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (standing instructions in `.bolt/prompt`).

## Decisions, constraints & rationale

- Supabase database is already integrated — never set up, provision, create, or reconnect it; enquiry forms save to it.
- Centralized business configuration file (single source for editable content like hours, contact details, rates).
- Contrast system implemented via CSS variables rather than per-element overrides; removed obsolete color tokens (e.g. SectionHeading "dark" variant now uses themed text scale).
- Pricing confirmed: N$200/month + N$50 card, N$20 day pass.
- Verification via build, type check, and error monitor only (no manual click-through); user reports any remaining contrast issues by section.
- All known light-mode contrast leaks fixed: location section now theme-aware; final CTA outline button keeps light text on photos.

## Open questions & assumptions

- Pending user-supplied content: WhatsApp number, real opening hours, trainer profiles, multi-month rates (editable in business config file).
- Exact brand name and final copy not yet finalized ("to be confirmed" notices remain).
- No authentication requirements identified so far.