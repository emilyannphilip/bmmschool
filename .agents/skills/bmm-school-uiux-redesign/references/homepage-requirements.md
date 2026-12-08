# Homepage hierarchy

Use the following order in the homepage wireframes and prototype. Quoted headings and hero copy are suggestions. Use approved text and verified destinations for production-facing work.

1. **Header and navigation**  
   Preserve the original logo and official school name. Use the sitewide two-level header, accessible dropdowns, responsive mobile navigation, and a prominent **Apply Now** button. Follow the [sitemap](sitemap.md#sitewide-header).
2. **Hero banner**  
   Create a full-width cinematic section with approved BMM campus or student imagery and a subtle dark overlay for text legibility. Suggested heading **Rooted in Values. Inspired by Excellence.** and supporting copy “Empowering young minds through knowledge, character, creativity and holistic education.” Include **Apply for Admission**, **Explore Our Campus**, “Established in 1983”, and the school location. Keep the composition focused. A controlled slider or campus video is optional. Supply a static image fallback for mobile and reduced motion.
3. **Admission announcement**  
   Show verified admission status, current academic year, a short description, and **Apply Now**. Make the content updateable independently of the design.
4. **Quick access services**  
   Give Admissions, Fee Payment, Academic Calendar, Circulars, Transfer Certificate, and Downloads compact, clearly labelled links. Use consistent, selectively colourful icons and minimal supporting text.
5. **Welcome to BMM School**  
   Suggested heading **More Than a School. A Foundation for Life.** Use an asymmetric image-and-content layout with a short introduction, heritage, philosophy, founding year, authentic photography, and **Discover Our Story**.
6. **School achievements in numbers**  
   Show verified years of educational excellence, faculty, enrolment, achievements, and alumni figures as available. Clearly mark unverified figures as placeholders requiring school approval. Use subtle animated counters with final values available without motion.
7. **Academic programmes**  
   Suggested heading **Every Stage. Every Possibility.** Feature Kindergarten, Primary School, Middle School, Secondary School, and Senior Secondary School. Each card needs a relevant photo, title, concise description, and **Explore Programme** link to its detail page.
8. **Why choose BMM?**  
   Suggested heading **Education Beyond the Classroom**. Use a compact icon layout for academic excellence, values and character, dedicated educators, creativity and innovation, holistic development, sports and cultural opportunities, and a supportive learning environment.
9. **Principal’s message**  
   Use an editorial composition with the official portrait, verified name and designation, a short approved message, and **Read Full Message**.
10. **Campus and infrastructure**  
    Suggested heading **Spaces That Inspire**. Use an image-led bento grid for verified science laboratories, computer laboratory, library, audio visual room, classrooms, sports facilities, hostel, and transportation. Supply concise descriptions and links to facility details.
11. **Academic excellence and achievements**  
    Suggested heading **Celebrating Excellence, Inspiring Generations**. Present verified CBSE Class X and XII results, toppers, competitive examination, sports and cultural achievements, and student success stories. Use statistics, achievement cards, and year filters backed by approved data.
12. **Life at BMM**  
    Suggested heading **Beyond Books. Beyond Boundaries.** Build a photo-led editorial layout for sports, arts and culture, celebrations, clubs, leadership, social service, science exhibitions, student initiatives, and BMM Aksharakkoodu. Include **Explore Campus Life**.
13. **News, events and announcements**  
    Suggested heading **What’s Happening at BMM**. Give Latest News, Upcoming Events, Important Announcements, and Official Circulars distinct areas. Each news or event card includes a photo, category, title, date, summary, and **Read More** link. Use stationary listings.
14. **Virtual campus tour**  
    Suggested heading **Experience BMM**. Feature an approved campus introduction video and walkthrough, with drone footage when available. Use a 360-degree tour only when the required assets are available. Include **Virtual Tour** and **Schedule a Campus Visit** with validated destinations.
15. **Parent and alumni testimonials**  
    Suggested heading **Voices of Our Community**. Show approved testimonials with name and parent or alumni designation. Include a photo only with consent and provide accessible carousel controls.
16. **Admission call to action**  
    Suggested heading **Start Your Journey with BMM**. Present **Apply Now**, **Admission Enquiry**, **Book a Campus Visit**, and **Contact Admissions**. Use a navy or maroon section with restrained gold accents.
17. **Footer**  
    Include the original logo, a brief school introduction, quick links, admissions links, parent resources, CBSE Mandatory Public Disclosure, address, telephone, email, office hours, official social links, Privacy Policy, Terms of Use, sitemap, and copyright. Use the social platforms’ original brand colours for their icons and verify official destinations.

## Phase 1 proposed homepage structure for review

Retain the 17 sections and their order above. Make the first screen a clear introduction to BMM and a direct route to Admissions. Keep the overall sequence **orient → help families act → establish heritage and academic credibility → show campus and outcomes → close with admissions and contact**. The following decisions tie the hierarchy to the audit.

| Section range | Phase 1 recommendation and content readiness |
| --- | --- |
| 1–4. Header, hero, announcement and shortcuts | Retain the school logo, TC and externally hosted fees. Use a committed static school photo with accessible hero text and two actions. Replace the ticker with one dated admissions panel. Shortcuts link to admissions, fees, calendar, TC and downloads. Keep Circulars conditional on an official source. |
| 5–9. Welcome, numbers, programmes, values and principal | Lead with the verified founding year and a short authentic narrative. Keep headline stats conditional on source, definition and reporting period. Use five stage cards with school-approved boundaries. Add the principal’s name, portrait and message after reconciling source conflicts. |
| 10–13. Campus, achievements, campus life and news | Use stage-relevant photos and short facility summaries backed by real sources. Give Class X and XII outcomes readable text and distinct years. Feature BMM Aksharakkoodu as a school-specific entry. Keep current stories and notices dated and move old material to an archive. |
| 14–17. Visit, testimonials, final admissions and footer | Offer a photo-led visit guide and directions with approved media. Tour footage, booking and testimonials depend on verified content, permission and a maintained destination. Use Admissions Enquiry and Contact Admissions for approved contact paths. Keep privacy, terms, and owned social destinations subject to verified school content. |

For Phase 2 wireframes, represent optional sections as conditional content. A first release can carry the visit guide without a fabricated tour and use verified school stories while testimonials are pending. Keep useful document links in both the relevant content pages and the Resources navigation. See the [audit](website-audit.md#phase-1-audit-findings) and [client resource checklist](client-resource-checklist.md#phase-1-resource-requests).

## Phase 2 wireframe checkpoint

The desktop and mobile wireframes in `docs/wireframes.html` retain the 17-section order. Admissions and parent shortcuts come before the heritage and academic narrative. The mobile flow retains the same information order in a single reading column. Unverified figures, principal material, tour footage and testimonials have clearly identified prototype states.

## Phase 3 implementation checkpoint

`src/app/page.tsx` implements the full hierarchy with published BMM imagery, the existing payment link, and the 2027–28 public admissions announcement. Public results and founding facts replace unverified headline counts. Portraits, principal copy, tour video and testimonials have clearly identified review states. The 1440px, 390px and 320px browser samples fit their viewports.
