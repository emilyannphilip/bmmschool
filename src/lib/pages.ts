import { aboutPages } from "@/lib/pages-about";
import { academicPages } from "@/lib/pages-academics";
import { admissionPages } from "@/lib/pages-admissions";
import { campusPages } from "@/lib/pages-campus";
import { resourcePages } from "@/lib/pages-resources";
import type { PageEntry } from "@/lib/page-types";
import { school } from "@/lib/site";

export const pages: Record<string, PageEntry> = {
  ...aboutPages, ...academicPages, ...admissionPages, ...campusPages, ...resourcePages,
  "/contact": {
    title: "Contact Us",
    description: "Reach BMM English Medium Senior Secondary School in Pampady, Kottayam.",
    kind: "contact",
    actions: [{ label: "Call the School", href: `tel:${school.telephone}` }, { label: "Get Directions", href: school.directions }],
    source: school.original + "/contactus",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How this BMM frontend prototype handles information while official policy text awaits school approval.",
    sections: [
      { title: "Prototype forms", paragraphs: ["Enter fictional information only. Form and mock file details stay in the open page for validation and are cleared when you exit or complete the prototype. They are never sent to the school."] },
      { title: "External services", paragraphs: ["School documents, payment, maps and media may open or load from external providers on request. For an official policy or privacy question, contact the school."], links: [{ label: "Contact the School", href: "/contact" }] },
    ],
  },
  "/terms": {
    title: "Terms of Use", description: "Information about exploring the BMM frontend prototype and using official school destinations.",
    sections: [{ title: "Official school transactions", paragraphs: ["This prototype demonstrates the planned experience. Use the school’s published admissions forms and official service destinations for applications, payments and other transactions. Approved school terms are awaiting confirmation."], links: [{ label: "Official BMM website", href: school.original }] }],
  },
  "/sitemap": { title: "Sitemap", description: "Find every major school section and the prototype’s supporting pages.", kind: "sitemap" },
  "/search": { title: "Search BMM", description: "Search the prototype’s local pages and school resources.", kind: "search" },
};

const oldMenus: Record<string, string> = {
  "about-us":"/about/principal", "about us":"/about/history", "rules & regulations":"/about/school-rules", pta:"/about/pta",
  "mission & motto":"/about/vision-and-mission", "bmm family":"/about/bmm-family", management:"/about/management",
  admission:"/admissions", clubs:"/campus-life/clubs", "fee structure":"/admissions/fee-structure", "annual report":"/resources/annual-reports",
  "courses offered":"/academics", "result 2020":"/academics/results", "sports corner":"/campus-life/sports",
  "our facilites..":"/campus-life/facilities", "our facilities":"/campus-life/facilities",
  bmmaudio1:"/resources/aksharakkoodu", activities:"/campus-life/clubs", faculties:"/academics/faculty",
  "download forms":"/resources/downloads", magazine:"/resources/school-magazine", "mandatory disclosure":"/resources/disclosure",
  tc:"/resources/transfer-certificates", "tc 2019":"/resources/transfer-certificates", "tc format":"/resources/transfer-certificates",
  "51":"/admissions", yogaday:"/academics/results", news3:"/resources/news/bhavasudha",
  clab:"/campus-life/facilities/computer-lab", "chemistry lab":"/campus-life/facilities/science-labs",
  audiovdroom:"/campus-life/facilities/audio-visual-room", physlab:"/campus-life/facilities/science-labs",
  biolab:"/campus-life/facilities/science-labs", calendar:"/resources/calendar", report:"/resources/annual-reports",
  "school curriculum":"/academics/curriculum",
};

const disclosureAliases: Record<string, number> = {
  affiliation:1, "trust registration":2, noc:3, prior:4, "building fitness":5, "fire and safety":6, water:7,
  "non proprietary":8, "teacher 2021-22":9, "norms of fee":11, smc:13, "text book":14, "staff2022-23":17,
  mandatory:19, "oasis report":21, "self certification":23,
};

export function legacyDestination(segments: string[]) {
  const [group, item, album, sub] = segments.map((segment) => segment.toLowerCase());
  if (group === "contactus" && segments.length === 1) return "/contact";
  if (group === "viewgallery" && segments.length === 1) return "/campus-life/gallery";
  if (group === "gallerysubdisplay" && item === "general" && album && sub === "sub" && segments.length === 4) return "/campus-life/gallery#original-albums";
  if ((group === "submenudisplay" || group === "staticsubmenudisplay") && segments.length === 2) {
    if (Object.hasOwn(oldMenus, item)) return oldMenus[item];
    if (Object.hasOwn(disclosureAliases, item)) return "/resources/disclosure#document-" + disclosureAliases[item];
  }
  return undefined;
}
