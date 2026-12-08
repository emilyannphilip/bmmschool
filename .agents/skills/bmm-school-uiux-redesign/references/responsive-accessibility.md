# Responsive design and accessibility

## Viewport checks

Verify every approved page and key interaction at the following viewport widths in CSS pixels.

| Class | Widths |
| --- | --- |
| Desktop | 1440px, 1920px |
| Laptop | 1024px, 1280px |
| Tablet | 768px |
| Mobile | 320px, 375px, 390px, 430px |

Check the mobile navigation drawer and nested menus, readable fluid typography, optimised image sizes, touch-friendly controls, responsive tables, and simplified forms. Keep the page free of horizontal overflow. Check candidate sticky bottom links for Admissions, Call, and WhatsApp only if the navigation has been approved and the destinations are supported. Verify the mobile controls leave page content and keyboard focus visible.

## Accessibility

Target WCAG 2.2 AA. Verify semantic landmarks and heading hierarchy, accessible text and control contrast, visible keyboard focus, logical tab order, adequate touch target size and spacing, meaningful image alternatives, form labels and error announcements, and screen-reader access to controls and changes in state.

Test the header and drawer, dropdowns, search, forms, filters, gallery lightbox, dialogs, FAQ accordion, timeline, and testimonial carousel with keyboard and representative screen-reader flows. Check accessible names, expanded states, open and close actions, and focus placement and return. Verify approved PDFs and media are reachable, with captions or transcripts for relevant video as needed.

## Motion and performance

Use purposeful section reveals, gentle image zoom, subtle counters, short menu transitions, an interactive timeline, lightbox, FAQ accordion, controlled testimonial carousel, and smooth scrolling where useful. Keep controls usable without animation or autoplay audio. Avoid distracting transitions and unnecessary loading screens.

Respect `prefers-reduced-motion`. Provide a static hero fallback for reduced-motion and mobile users, make values visible without counters, and reduce or skip moving transitions and smooth scrolling. Optimise served image sizes and formats while preserving suitable framing. Record tested viewports, flows and states, defects, fixes, and any verification limits in [phase progress](phase-progress.md).

## Phase 1 baseline

- Rendered seven BMM routes and all four reference homepages at 1440px and 390px. BMM’s sampled pages fit the 390px viewport, but long utility rows use significant first-screen space. BMM’s hamburger opened the menu. Its initial markup did not provide an accessible name or an expanded state. Verify nested controls and focus explicitly in later testing. [BMM home](https://bmmschoolpampady.co.in/)
- No H1 appeared on the seven sampled BMM pages. The ticker is a moving marquee, some results images have generic alternatives, the gallery has visual link controls, and the contact inputs use placeholder-only prompts in the inspected markup. Check one H1, descriptive document and photo labels, visible labels, pause options, and keyboard-accessible image browsing. [Results](https://bmmschoolpampady.co.in/submenudisplay/RESULT%202020) · [Gallery](https://bmmschoolpampady.co.in/viewgallery) · [Contact](https://bmmschoolpampady.co.in/contactus)
- Prioritise disclosure PDF fallbacks, 320px table handling, labelled icon and menu controls, legible utility labels, visible focus and a nonanimated hero/announcement. Fit-to-width at one mobile size does not establish the full matrix.
- Treat this as a baseline inspection. The complete width, assistive technology, interactive state and document accessibility checks are listed above for the approved later phases.

## Phase 2 viewport matrix update

The implementation brief adds 820px alongside 768px for tablet testing. The full Phase 6 matrix is 1920, 1440, 1280, 1024, 820, 768, 430, 390, 375 and 320 CSS pixels.

## Phase 6 verification checkpoint

The production browser pass covered every requested width for all 59 linked routes. It found no page-width overflow, header overlap, hero clipping, or broken displayed images. A final axe run reported no violations across 17 pages and states, including 320px drawer, form, validation, lightbox and document preview states. Keyboard interactions and the browser accessibility tree were checked. Full assistive-technology and real-device coverage remain outside these measured results.

The [verification report](../../../../docs/verification.md) records the mobile and desktop Lighthouse results separately from the stated targets. Mobile performance scored 86 against the 90+ target. Mobile LCP and CLS met their stated targets. Field INP remains unmeasured.
