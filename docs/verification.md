# BMM School prototype verification

8 December 2026 · Phase 6

The local production build uses Next.js 16.5.1 App Router, TypeScript, Tailwind CSS, shadcn-style UI primitives, and Lucide. The desktop and mobile flows are documented in the [wireframes](wireframes.html).

## Functional verification

- `npm run lint`, `npm run typecheck`, and `npm run build` passed.
- 59 linked routes passed the production crawl. The legacy admissions entry opened its new page and an unknown legacy route returned HTTP 404.
- 16 Playwright checks passed. They covered both navigation variants, four mock forms, required-field errors, retries, search and filtering, image and video previews, PDF previews and downloads, calendar navigation, FAQ, testimonials, history and back-to-top.
- The mock forms made zero application write requests. The existing public eSchool login returned HTTP 200. No account or payment was used.
- The production viewport pass and functional tests recorded zero application JavaScript errors.

## Responsive design and accessibility

The Edge viewport matrix covered all 59 routes at 1920, 1440, 1280, 1024, 820, 768, 430, 390, 375, and 320 CSS pixels. All 590 route-and-width checks passed. Checks covered layout width, headings, the main landmark, header overlap, hero clipping and visible broken images. The automated axe run reported no violations across 17 tested pages and interaction states. Keyboard checks covered drawer and dropdown controls, Escape and focus return, and gallery navigation. The browser accessibility tree exposed landmarks, headings, navigation, buttons and form controls.

Automated and keyboard checks covered the local Edge build. A full assistive-technology and real-device WCAG conformance review remains separate.

## Performance measurements

Lighthouse 13.7.0 tested the local production homepage in Edge. Mobile used Lighthouse's default throttled profile. Desktop used the desktop preset.

| Measurement | Target | Mobile actual | Desktop actual |
| --- | --- | --- | --- |
| Lighthouse Performance | 90+ | 86 | 100 |
| Lighthouse Accessibility | 95+ | 100 | 100 |
| Lighthouse Best Practices | 95+ | 100 | 100 |
| Lighthouse SEO | 95+ | 100 | 100 |
| LCP | ≤ 2.5 s | 2.073 s | 0.736 s |
| CLS | ≤ 0.1 | 0.000 | 0.004 |
| Total Blocking Time | Lab diagnostic | 497 ms | 15 ms |
| Field INP | ≤ 200 ms | Requires real-user data | Requires real-user data |

Mobile performance was 77 in the initial build. The optimisation passes deferred form code until a modal opens, reduced link prefetching and hydration, and introduced precompressed, separately composed hero images with high fetch priority.

The local runs missed the stated targets for mobile performance. The separate browser stress check recorded 28 representative interactions on the local homepage at 4× CPU throttling. The longest recorded interaction was 896 ms. This synthetic timing is distinct from production INP.

## School content awaiting confirmation

Principal and governing board information, official portraits, faculty qualifications, enrolment and alumni numbers, testimonial quotes, tour video, mobile WhatsApp support, and a standalone parent portal need school verification. The Class XII 2026 totals and the mismatched date in the published calendar were left out of structured demo views. Official blank admissions forms, public-disclosure sources, the fee handoff and the school's certificate index remain reachable.
