# Website audit

The existing site is [BMM English Medium Senior Secondary School, Pampady](https://bmmschoolpampady.co.in/). Begin the audit in approved Phase 1. Use this reference to guide and record the findings.

## Coverage

- Trace every reachable page from main and utility navigation, dropdowns, side menus, footers, sitemaps, and contextual links. Note inaccessible or undiscovered areas as coverage gaps and request client access or source material where needed.
- Inventory page text, English and Malayalam content, branding, images and video, downloadable documents and PDFs, CBSE disclosures, existing URLs, navigation paths, and ownership where known.
- Map existing capabilities and external destinations, including search, fees, parent services, transfer certificates, applications, visit and contact forms, maps, and any other integrations encountered. Record whether each one is confirmed, broken, conditional, or inaccessible. Inspect public flows without making payments, creating accounts, or submitting live forms.
- Check usability on representative desktop and mobile layouts. Follow the tasks families actually use, such as finding admissions, academic programmes, fee payment, notices, transfer certificates, and disclosures. Capture observable issues with their page or service links.

## Findings and Phase 1 deliverables

For each inventory item, record the source URL, title, content or function, language if relevant, linked assets or external dependencies, evidence or access status, and proposed destination or action. Capture outdated, duplicate, conflicting, or missing information with enough evidence for the school to verify it. Preserve existing material until an approved decision resolves it. Flag any planned functionality change for approval.

Deliver the existing page and content inventory, the usability and design findings, the reference-site analysis, a proposed sitemap mapped to existing destinations, and a client resource list. Surface gaps or new services separately from confirmed content. File the audit findings here and record the checkpoint in [phase progress](phase-progress.md).

## Phase 1 audit findings

**Audit date** 7 December 2026, Asia/Calcutta. **Design concept** Heritage Meets Modern Education.

The audit followed the live header, footer, homepage, nested content, disclosure index, gallery albums and public search discoveries, including two alternate static facilities and activities routes. The live crawl checked **68 BMM-domain endpoints** and reached a fixed point. It found **64 reachable HTML pages**, one malformed content link with HTTP 404, a reachable robots file, and two standard sitemap URLs returning 404. Linked media and document URLs were counted separately. The robots file supplied no sitemap URL. The HTML count includes thin pages, print or PDF wrappers, linked archives, and search-discovered routes. [Homepage](https://bmmschoolpampady.co.in/) · [Robots file](https://bmmschoolpampady.co.in/robots.txt) · [Gallery](https://bmmschoolpampady.co.in/viewgallery) · [Disclosure index](https://bmmschoolpampady.co.in/submenudisplay/MANDATORY%20DISCLOSURE)

Used a browser to sample the BMM homepage, Admissions, Disclosure, Contact, Gallery, Results and TC at **1440px and 390px**. Inspected rendered structure, colours, typography, viewport behaviour, the mobile menu and public workflow entry points. Used read-only URL and response-header checks for the asset register. The inventory distinguishes what a page presents, what its destination exposes, and what still needs an authorised user or school owner to verify.

### Strengths to retain

- BMM already has school-specific material for the visual identity. The original crest and wordmark, campus aerial, classroom and cultural imagery, founding narrative, mission, and Malayalam literary work connect the redesign to the school. [Home](https://bmmschoolpampady.co.in/) · [About](https://bmmschoolpampady.co.in/submenudisplay/About%20Us) · [BMM Aksharakkoodu](https://bmmschoolpampady.co.in/submenudisplay/Bmmaudio1)
- Essential services are visible. TC and Pay Now are in the utility header, Admissions publishes eligibility and blank forms, and the disclosure index links 23 entries. Preserve these access paths through migration. [Home](https://bmmschoolpampady.co.in/) · [Admissions](https://bmmschoolpampady.co.in/submenudisplay/ADMISSION) · [Disclosure](https://bmmschoolpampady.co.in/submenudisplay/MANDATORY%20DISCLOSURE)
- Eight accessible local album routes, academic result tables, programme and facility content, and externally hosted publications provide starting material for useful detail pages. [Gallery](https://bmmschoolpampady.co.in/viewgallery) · [Results](https://bmmschoolpampady.co.in/submenudisplay/RESULT%202020) · [Courses](https://bmmschoolpampady.co.in/submenudisplay/Courses%20Offered)
- Sitewide navigation and visual branding are recognisable across the sampled routes. The mobile toggle opened the main menu at 390px, and the sampled BMM pages had a document width of 390px at that viewport.

### Weaknesses and usability findings

| Priority | Observed issue | Proposed response |
| --- | --- | --- |
| High | Admissions sits under Academics and the homepage notice points to a sparse Flash News page. The hero makes results and event news visible while the application path relies on a ticker, submenu and document links. | Promote Admissions to a main item. Put one admissions CTA in the hero and a dated notice below it. Link to eligibility, steps and the approved forms from the Admissions page. [Home](https://bmmschoolpampady.co.in/) · [Flash News](https://bmmschoolpampady.co.in/submenudisplay/51) · [Admissions](https://bmmschoolpampady.co.in/submenudisplay/ADMISSION) |
| High | Contact and disclosure sources conflict on pin code, contact details, hours and leadership. The live legacy Management route showed validation sample text. | Ask the school to name the source and owner for each field before publishing shared header, footer, leadership and disclosure content. [Contact](https://bmmschoolpampady.co.in/contactus) · [Disclosure](https://bmmschoolpampady.co.in/submenudisplay/MANDATORY%20DISCLOSURE) · [Faculty](https://bmmschoolpampady.co.in/submenudisplay/FACULTIES) · [Management](https://bmmschoolpampady.co.in/submenudisplay/MANAGEMENT) |
| High | The TC index title and local archive year disagree. Certificate archives include documents served through the local public index and external Drive links. | Keep the issued-certificate and blank application paths distinct. Reconcile the archive labels and obtain school confirmation of the public-access policy before migration. [TC index](https://bmmschoolpampady.co.in/submenudisplay/TC) · [Legacy TC archive](https://bmmschoolpampady.co.in/submenudisplay/TC%202019) |
| High | Documents use iframe-only wrappers or generic links. The Contact form uses placeholder prompts without associated visible labels in the inspected HTML. The mobile menu button has no useful accessible name or controls relationship in its initial markup. | Provide document title, year, format, view and download options. Use semantic labelled controls, descriptive link text and accessible navigation states. [Disclosure](https://bmmschoolpampady.co.in/submenudisplay/MANDATORY%20DISCLOSURE) · [Contact](https://bmmschoolpampady.co.in/contactus) · [Home](https://bmmschoolpampady.co.in/) |
| Medium | The seven sampled BMM pages had no H1. All sampled BMM pages exposed the same Home page title. Carousel clones repeat headings, some gallery and results imagery uses generic alternatives, and the flash-news strip uses marquee markup. | Use one descriptive H1 and distinct title per route, stationary notices, quality image descriptions and a reduced-motion-friendly media pattern. [Home](https://bmmschoolpampady.co.in/) · [Results](https://bmmschoolpampady.co.in/submenudisplay/RESULT%202020) · [Gallery](https://bmmschoolpampady.co.in/viewgallery) |
| Medium | The 16px white and #2F75F7 button text/background pair measures approximately 4.19 to 1. On mobile, header address and contact rows plus utility buttons use substantial first-screen space. | Validate normal-size CTA colours, shorten the mobile header, and preserve service shortcuts inside labelled routes. [Home](https://bmmschoolpampady.co.in/) · [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Medium | Public information is split across downloads, CBSE disclosure, activities, modern and legacy routes, and Drive. Generic “Read More” and date-free entries make scanning and comparison harder. | Group parent documents and school news by task and year, preserve links to established destination pages, and flag unowned, undated or unverifiable entries. [Downloads](https://bmmschoolpampady.co.in/submenudisplay/DOWNLOAD%20FORMS) · [Activities](https://bmmschoolpampady.co.in/submenudisplay/activities) · [Disclosure](https://bmmschoolpampady.co.in/submenudisplay/MANDATORY%20DISCLOSURE) |

### Key journey checks

| Journey | Existing route and result | Phase 1 recommendation |
| --- | --- | --- |
| New family applying | Academics → Admission → two PDF application types. A moving homepage announcement points to an almost empty local news page. | One admissions landing page with intake year, stages, eligibility, checklist, downloadable forms, fees and contact. Treat online application and visit booking as proposed until the school confirms them. |
| Current family paying fees | Pay Now opens the public eSchool login. Contact links and map are available elsewhere. | Keep Fee Payment visible in the utility bar and indicate the handoff. A separate Parent Portal label needs confirmation. |
| Obtaining a TC or applying for one | Utility TC opens the year archive. Downloads has a distinct blank TC application and disclosure has a TC format. | Present three clearly labelled resources and preserve the external and older archive entry points subject to the school’s publication decision. |
| Finding a result or disclosure | A Results link is under Academics and repeated inside Disclosure. Academic Calendar is inside the disclosure table. | Link relevant disclosures and calendar from a searchable Resources hub and use one verified Results destination with year and class navigation. |
| Reaching the school | Contact route offers a form with CAPTCHA, phones, hours and a map. The footer also has a Google Maps embed. | Publish verified reception and admissions hours and contact methods. Keep an accessible directions link and a clear enquiry form. |

### Differentiation opportunities

1. **BMM heritage archive.** Build a readable timeline from the founding account onward, with verified milestones, official captions, and an optional oral-history excerpt where the school can provide one. Connect values to concrete activities and achievements already represented on the site.
2. **BMM Aksharakkoodu reading and listening library.** Give the existing Malayalam and English work a discoverable home with language, format and year filters, authorised covers, and optional audio transcripts. Preserve original names and working links. Confirm author and image consent.
3. **Evidence-led programmes and outcomes.** Pair each educational stage with a real classroom or campus story, approved subject pathways, and a consistent class/year results view. Label source dates and make achievement graphics readable as text.
4. **First-visit guide.** Start with approved photos and text labelled by campus area, then link to directions and an approved visit channel. Add video or a 360° tour only when BMM can supply media and maintain it.
5. **Parent resources by task.** Give admissions, payment, TC, calendar, circulars and disclosures stable links and effective-year labels. The family-facing task guides and school-specific archive can distinguish BMM without borrowing another institution’s design.

### Coverage and limitations

The crawl covers discoverable public content on the audit date. Unlinked CMS records, private areas and any undisclosed routes require a school-side export. The [asset register](asset-register.md) records document response status and what could be tested across access-controlled, embedded and signed media. No enquiry, authentication or payment was submitted. Individual student certificates were counted by link, and their contents and identifiers are excluded from the deliverables. The visual checks are representative and leave the full viewport matrix, screen-reader verification, keyboard regression coverage and document accessibility for later approved phases.

See the [full inventory](content-functionality-inventory.md), [content discrepancy report](missing-inconsistent-content.md), [proposed sitemap](sitemap.md), [homepage hierarchy](homepage-requirements.md), and [page-wise recommendations](inner-page-requirements.md).
