# Inner pages and interactions

Use the shared header, footer, breadcrumbs, typography, colour tokens, and responsive layout across every approved page. Use the [sitemap](sitemap.md) for routes and labels. Reuse components across page families.

| Page family | Content and interaction requirements |
| --- | --- |
| About Us | Institutional history and interactive timeline, founder and heritage, vision and mission, core values, principal’s message, management and governing board, and PTA information. |
| Academics | Programme overview and a detail page for every stage. Include curriculum, teaching methodology, subject combinations, learning objectives, faculty profiles, and academic results. |
| Admissions | Overview, eligibility, step-by-step procedure, online application form, required documents, fee structure, campus visit booking, admission enquiry, and FAQs. |
| Facilities | Bento-grid overview, dedicated detail pages as needed, authentic photography and galleries, short descriptions, and campus infrastructure. |
| Faculty | Department-wise profiles with official portraits, names, designations, and qualifications. Use search and department filters where appropriate. |
| Campus Life | Sports, arts and cultural programmes, clubs and extracurriculars, student leadership, celebrations, social service, and student achievements. |
| Gallery | Photo and video albums, academic-year and event-category filters, masonry image layout, full-screen preview, and an accessible lightbox. |
| Academic Results | Class X and XII results, academic-year filters, pass percentages, achievements, approved topper photographs, and downloadable result documents where appropriate. |
| Resources | Calendar, circulars, announcements, school magazines, downloadable forms, transfer certificates, and CBSE Mandatory Public Disclosure. Provide categorised listings, search, PDF preview, and download options. |
| Contact Us | Verified address, office hours, school and admissions contact details, enquiry form, Google Maps integration and **Get Directions**. Include WhatsApp only if officially supported. |

## Forms and popups

Use a consistent pattern for Admission Enquiry, Online Admission Application, Campus Visit Booking, General Contact Enquiry, and Alumni Registration if approved.

- Provide clear labels and required-field indicators, inline validation and accessible error states, a loading state, and a success confirmation. Include cancel and close controls and privacy consent where required.
- Use mock submission behaviour and sample data in design and testing. Keep the entire flow local, including consent, success, and validation interactions. Collect and transmit zero real student or parent information.
- Reuse the approved dialog, lightbox, timeline, filter, and FAQ accordion behaviours. Follow the [keyboard and motion requirements](responsive-accessibility.md) and verify focus returns to the trigger after dialogs close.

## Phase 1 page-wise redesign recommendations

| Page or route family | Recommended treatment |
| --- | --- |
| **School History, Founder, Mission & Motto, BMM Family** | Break the long introduction into history, mission and community sections. Build a dated, readable timeline only from school-verified events. Caption the current BMM Family gallery and confirm labels and photo permissions, including for legacy images. |
| **Principal, Management, PTA, Rules** | Separate leadership, governance, PTA and school policies. Use reviewed portraits and dated role lists, give the principal page an approved message, and make policy headings scannable. Correct punctuation and dated wording only with the school’s consent. |
| **Academics and Faculty** | Design a programme overview and consistent stage pages with verified class ranges, subject choices, an example of student work, facility links and an Admissions link. Use a department-grouped faculty directory with an effective-year label. Include filtering where it helps the verified roster. |
| **Admissions and Fees** | Create one page for eligibility, required documents, process, intake dates, fees and contact. Show the two blank forms with stages and clear PDF names. Publish a dated, readable fee table with mobile layout. Gate online application, booking and enquiry integrations on separate confirmation. |
| **Facilities, labs, hostel and transport** | Add a visually navigable campus overview. Use facility cards linking to meaningful pages or named sections. Consolidate headline-only lab pages with substantive facility text, keep the legacy links, and verify availability and constraints for hostel and transport. |
| **Sports, Clubs, Activities and event news** | Use programme summaries, category tags and dated event listings. Preserve the audit’s event and media links, replace the malformed Investiture link after the school confirms its destination, and differentiate archived posts from current notices. |
| **Gallery and albums** | Keep all eight discoverable albums, provide category and year labels, correct “CHILDERNS DAY”, reconcile the Merit Day year, and use descriptive photo captions, keyboard-accessible lightbox actions and permission-reviewed image replacements. |
| **Academic Results and achievements** | Merge the overlapping results entry points with one authoritative landing page. Show Class X and XII by year and explicitly record any missing year. Provide accessible text alongside achievement artwork and secure permissions for individual photos or profiles. |
| **News and Announcements, Circulars, Calendar, Reports** | Use dated entries and explicit archive labels. Keep the notice action connected to Admissions. Link to the official annual report and calendar with a period and update owner. Add a distinct Circulars page only when a source is available. |
| **Downloads, magazines and Aksharakkoodu** | Use a language- and format-aware resource catalogue. Expose the TC and leave forms alongside canonical admissions forms. Keep magazines by academic year, preserve Malayalam titles and reading/listening links, and get permission for any new cover or audio presentation. |
| **Transfer Certificates** | Explain the difference between issued certificates, blank application and specimen format. Preserve existing entry points while correcting the year mapping, and obtain an owner-approved policy for access and publication of individual records. |
| **CBSE disclosure and its document pages** | Keep all 23 categories and their verified contents searchable and directly reachable. Pair previews with explicit download links and validated year or revision metadata. Use responsive labelled tables and a single authoritative list. |
| **Contact and campus visit** | Present verified reception and admissions contacts, working hours and location. Offer accessible directions even when the map fails to load. Use labelled inputs and clear confirmation states for prototypes. Confirm any WhatsApp and visit-booking publication decisions. |
| **Broken, empty and renamed legacy pages** | Give each route a working alias or redirect to the closest matching approved content. Retain links to established parent services and archives until replacements and ownership are confirmed. |

See [the live-route migration map](content-functionality-inventory.md#page-inventory) for existing destinations and [the findings report](missing-inconsistent-content.md) for checks that affect publication.

## Phase 4 implementation checkpoint

The prototype implements all page families in content modules under `src/lib/pages-*.ts` with shared routing and breadcrumbs. The static layout includes the published faculty roster, results, historical albums, 23 disclosure resources, the 2026–27 school calendar, contact options and a responsive admissions process. Original sites and unaudited records are referenced through the official destinations. The 59-route crawl and custom 404 check passed.

## Phase 5 implementation checkpoint

The interactions and local-only forms are implemented in `src/components/`. React Hook Form and Zod validate sample input. Original admissions PDFs, the school's calendar and a text results summary are downloadable locally. External disclosure PDFs keep their school sources and preview controls. The school’s published event calendar was visually reviewed and used for date navigation. The inconsistent June 2027 row was left out of the interactive date selection.
