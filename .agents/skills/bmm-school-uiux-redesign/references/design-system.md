# Design system

## Identity and colour

Preserve the official school name and original logo. Validate this proposed palette against official BMM branding during Phase 2. Use the approved tokens consistently after sign-off.

| Role | Colour | Hex |
| --- | --- | --- |
| Primary | Deep Navy | `#142B45` |
| Secondary | Heritage Maroon | `#7B2539` |
| Accent | Antique Gold | `#C5A15C` |
| Alternate canvas | Warm Ivory | `#F8F5EE` |
| Primary canvas | White | `#FFFFFF` |
| Primary text | Charcoal | `#252B35` |
| Secondary text | Muted Grey | `#64748B` |

Use white and ivory as the main canvases. Reserve navy and maroon for navigation, the footer, key sections and calls to action. Use gold sparingly, including on the final admissions section. Check contrast for the actual pairings on light, dark, and photographic backgrounds, including interactive states.

## Typography

Use Playfair Display for main headings and Plus Jakarta Sans for body, navigation, and buttons. Preserve Malayalam text and verify that the font fallback renders it legibly. Use responsive CSS `clamp()` where appropriate and keep the type scale coherent across screens.

| Element | Desktop target |
| --- | --- |
| Hero heading | 56–64px |
| Section heading | 32–36px |
| Subheading | 22–24px |
| Main body | 17px |
| Navigation | 14–15px |
| Button label | 14–16px |

## Layout and components

- Set the desktop content width to a maximum of 1440px and aim for 80–100px between desktop sections. Use a responsive 12-column grid with consistent alignment and generous whitespace.
- Vary the section composition. Use asymmetric editorial layouts for stories and a bento grid for facilities and suitable campus-life features. Use cards where items need comparison or independent links. Keep card radii at 8–12px with subtle borders and minimal shadow. Keep gradients, highly rounded containers, and decorative elements to a minimum.
- Define shared design tokens and patterns for navigation, buttons, forms, document listings, and media components. Capture interaction states in the design system. Keep labels purposeful and prioritise authentic BMM photography.
- Preserve available original media. Use clearly labelled placeholders until authentic, approved images are available. Maintain consistent aspect ratios within a pattern, optimise images for delivery, and use official photos with the necessary student and community permissions.

## Phase 1 findings for design review

- The live BMM shell uses Poppins, bright blue (#2F75F7) action styling, white surfaces and the existing crest/wordmark. Preserve the crest and request the original mark, type usage and official colours before design approval. The proposed navy, maroon, gold and ivory are carried forward for brand validation. [BMM home](https://bmmschoolpampady.co.in/)
- Existing blue and white measure about 4.19 to 1. On the proposed palette, Antique Gold on Warm Ivory is about 2.24 to 1 and Muted Grey on Warm Ivory about 4.37 to 1, both below the 4.5 to 1 threshold for normal text. Gold on Deep Navy is about 5.90 to 1 and Muted Grey on White about 4.76 to 1. Carry these pairings and evidence into design review. [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Carry forward original campus and activity photography and a readable school-name lockup. Treat image-heavy content, motion controls, mobile label sizes and Malayalam rendering as design inputs. Use the [reference comparison](reference-websites.md#phase-1-comparison) for source examples.

## Phase 2 implementation

The prototype implements the approved palette in `src/app/globals.css`, with darker secondary text for ivory backgrounds and a dedicated focus colour. Playfair Display and Plus Jakarta Sans are local variable fonts. Noto Sans Malayalam supports the literary archive. The max-width wrapper, 12-column grid, 80–96px desktop spacing, fluid type, and shared button, dialog, photo, breadcrumb, table and form primitives live in the frontend source.

The original BMM wordmark is retained for the footer, with its crest paired with readable school-name text in the masthead. The two formats are derived from the published institutional asset. Desktop and mobile wireframes are in `docs/wireframes.html`.

## Phase 6 asset and performance checkpoint

The homepage uses three precompressed WebP variants of the published BMM campus image, including a dedicated portrait composition for small screens. The hero has high fetch priority and below-the-fold photographs retain responsive Next.js image optimisation. Local fonts, deferred form code, and reduced link prefetching lowered initial work. See the [verification report](../../../../docs/verification.md) for measured results.
