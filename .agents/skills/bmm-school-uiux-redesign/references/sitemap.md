# Proposed sitemap and navigation

Validate the sitemap in Phase 1 against audited routes, school services, and approved requirements. Map each existing page and utility to its proposed destination and flag gaps for approval. Keep existing essential content and service access reachable. Reconcile renamed or merged labels with existing URLs and document any required redirect or equivalent path for handover.

## Sitewide header

Preserve the original logo and official school name. Use a top utility bar and sticky main navigation, with a prominent **Apply Now** button.

- Place the contact number, email address, Fee Payment, Parent Portal if available, Transfer Certificate, and Search in the utility bar in that order.
- Use accessible dropdowns and a collapsible mobile drawer. Keep labels, order, and destinations consistent across pages. Verify existing external destinations before linking to them.

## Main navigation

| Main item | Dropdown items in order |
| --- | --- |
| Home | Homepage |
| About Us | School History, Founder, Vision and Mission, Principal’s Message, Management and Governing Board, PTA |
| Academics | Kindergarten, Primary School, Middle School, Secondary School, Senior Secondary School, Faculty, Academic Results |
| Admissions | Admission Overview, Admission Procedure, Online Application, Fee Structure, Admission FAQs, Campus Visit |
| Campus Life | Infrastructure and Facilities, Sports, Clubs and Activities, Arts and Cultural Activities, Hostel, Transportation, Photo and Video Gallery |
| Resources | News and Announcements, Academic Calendar, Circulars, Downloads, School Magazine, BMM Aksharakkoodu, Transfer Certificate, CBSE Mandatory Public Disclosure |
| Contact Us | Contact page |

Keep Transfer Certificate accessible from both requested locations. Verify the underlying destination for each link and CTA, including Fee Payment, Portal, admissions and visit booking. Treat provisional features as design proposals until verified and approved.

## Phase 1 proposed hierarchy and verified service handoffs

The navigation labels above remain the proposed top-level hierarchy. The paths below are planning labels for wireframes and migration review. Preserve every useful existing entry. Redirects or maintained aliases require the later migration plan.

| Group and proposed path | Existing sources and parent-to-child structure | Pending verification |
| --- | --- | --- |
| **Home** `/` | Current home → announcement, shortcuts, school introduction, programmes, results/news, campus and contact. | Verify notice owner and display dates. |
| **About Us** `/about` | School history and founder → approved heritage milestones. Vision and Mission → Mission & Motto. Principal’s Message → legacy `about-us` route. Management → governing board record. PTA, BMM Family and Rules & Regulations remain reachable. | Confirm leadership, current board, timeline dates and photo permission. |
| **Academics** `/academics` | Kindergarten, Primary, Middle, Secondary, Senior Secondary → restructured Courses Offered. Faculty → Our Faculties. Academic Results → School Result and the results news route. | Existing course text groups schooling into four stages. Confirm class ranges and approved detail for the five proposed stages. |
| **Admissions** `/admissions` | Overview and procedure → current Admissions page. Application Forms → the two current PDFs. Fee Structure → the current fee table. Admissions FAQs and Campus Visit remain proposals. | Confirm effective year, criteria and fees, and whether the school offers live application or visit booking. Use an approved contact route where direct online service is unavailable. |
| **Campus Life** `/campus-life` | Infrastructure and Facilities → Labs and AV Room, Hostel and Transport. Sports → Sports Corner. Clubs, Activities, Arts and Culture → Clubs, Activities and event news. Gallery → Gallery index and all eight albums. | Verify facilities, actual activities and photo/video consent. Establish a genuine campus tour source before offering a tour. |
| **Resources** `/resources` | News and Announcements, Academic Calendar, Circulars if available, Downloads and Forms, School Magazine, BMM Aksharakkoodu, Annual Reports, Transfer Certificates, and CBSE Mandatory Public Disclosure. Link PTA, faculty and results from disclosure without recreating their data. | Confirm document owners, current edition, access permissions and dated archive policy. |
| **Contact Us** `/contact` | Verified location, directions, office/admissions contacts and general enquiry. Preserve the public contact route and map and confirm form ownership. | Verify correct address, PIN, hours and the WhatsApp channel. |

### Utility and cross-links

- **Fee Payment** retains [the public eSchool login handoff](https://bmmschoolpampady.eschoolweb.org/login). Consolidate with a Parent Portal label only if the school verifies that the same provider serves both tasks. Show Fee Structure separately.
- **Transfer Certificate** remains available in both the utility header and Resources. Distinguish the issued TC archive, TC application and TC format. Keep the five visible year links subject to label and access corrections. [Current TC index](https://bmmschoolpampady.co.in/submenudisplay/TC) · [Forms](https://bmmschoolpampady.co.in/submenudisplay/DOWNLOAD%20FORMS) · [Disclosure](https://bmmschoolpampady.co.in/submenudisplay/MANDATORY%20DISCLOSURE)
- **Apply Now** should lead to the approved Admissions route or current forms until an official online application destination is available. Explain the next action and carry the academic year. [Current admissions page](https://bmmschoolpampady.co.in/submenudisplay/ADMISSION)
- **Search** is a proposed enhancement. Make the essential destinations discoverable directly through the navigation and homepage shortcuts.
- Use one primary destination for shared resources that the disclosure index, downloads, and other sections expose. Map the two alternate static Facilities and Activities routes to their approved canonical pages or dated archive material. Document the handling of duplicate, sparse, broken and legacy routes in the [route inventory](content-functionality-inventory.md).

## Phase 2 navigation decision

The canonical menu is defined in `src/lib/site.ts`. It carries over the seven main destinations, explicit admissions and resource paths, and the existing payment handoff. The utilities distinguish issued certificates and downloadable forms. Search indexes local content. The standalone Parent Portal remains conditional on school verification.
