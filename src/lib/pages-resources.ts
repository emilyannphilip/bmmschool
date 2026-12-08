import { photos, schoolSources } from "@/lib/content";
import { legacy, school } from "@/lib/site";
import type { PageEntry } from "@/lib/page-types";

export const resourcePages: Record<string, PageEntry> = {
  "/resources": {
    title: "Parent and Student Resources", description: "Find official information, important downloads, school publications and parent services.",
    tiles: [
      { label: "News and Announcements", href: "/resources/news" }, { label: "Academic Calendar", href: "/resources/calendar" },
      { label: "Circulars", href: "/resources/circulars" }, { label: "Downloads", href: "/resources/downloads" },
      { label: "Annual Reports", href: "/resources/annual-reports" }, { label: "School Magazine", href: "/resources/school-magazine" },
      { label: "BMM അക്ഷരക്കൂട്", href: "/resources/aksharakkoodu" }, { label: "Transfer Certificate", href: "/resources/transfer-certificates" },
      { label: "CBSE Mandatory Public Disclosure", href: "/resources/disclosure" },
    ],
  },
  "/resources/news": { title: "News and Announcements", parent: "/resources", description: "Find published school news, admissions announcements and links to the calendar and circulars.", kind: "news" },
  "/resources/news/bhavasudha": {
    title: "Bhavasudha Cultural Achievements", parent: "/resources/news", description: "Explore the school’s published reports on participation and student achievements in the 2025 and 2026 cultural conclaves.",
    photo: photos.amphitheatre, source: legacy("news3"),
    sections: [{ title: "Event records", paragraphs: ["BMM’s official report records the school’s participation and results, with links to performance clips. The school’s page includes the 2025 and 2026 entries."], links: [{ label: "Read the official school report", href: legacy("news3") }] }],
  },
  "/resources/calendar": {
    title: "Academic Calendar", parent: "/resources", description: "See a calendar view and open the academic calendar published by the school.", kind: "calendar", source: legacy("CALENDAR"),
  },
  "/resources/circulars": {
    title: "Official Circulars", parent: "/resources", description: "A standalone circulars archive is awaiting a confirmed school source.",
    actions: [{ label: "Current News and Announcements", href: "/resources/news" }, { label: "Academic Calendar", href: "/resources/calendar" }],
    sections: [{ title: "Find official updates", paragraphs: ["For an issued school circular, contact the office or use the school’s existing announcements."] }],
  },
  "/resources/downloads": {
    title: "Downloads and Forms", parent: "/resources", description: "Find blank admissions, transfer certificate and leave application forms from BMM.",
    kind: "documents", source: legacy("DOWNLOAD FORMS"),
  },
  "/resources/annual-reports": {
    title: "Annual Reports", parent: "/resources", description: "Open the school’s published annual report and its disclosure entry.",
    kind: "documents", source: legacy("ANNUAL REPORT"),
    sections: [{ title: "Report editions", paragraphs: ["The main navigation labels its report 2025–26. The disclosure index publishes a separate file. Consult the school for the current official edition."] }],
  },
  "/resources/school-magazine": {
    title: "School Magazine", parent: "/resources", description: "Explore the annual magazine archive from 2022–23 through 2025–26.",
    kind: "magazines", source: legacy("MAGAZINE"),
  },
  "/resources/aksharakkoodu": {
    title: "BMM അക്ഷരക്കൂട്", parent: "/resources", description: "Explore BMM’s published reading and listening archive, including English and Malayalam student work.",
    kind: "books", photo: photos.books, source: legacy("Bmmaudio1"),
  },
  "/resources/transfer-certificates": {
    title: "Transfer Certificates", parent: "/resources", description: "Find the school’s current index for issued certificates, the blank request form and the specimen document.",
    kind: "transfers", source: legacy("TC"),
  },
  "/resources/disclosure": {
    title: "CBSE Mandatory Public Disclosure", parent: "/resources", description: "Find the school’s 23 published disclosure categories, official sources and available PDF files.",
    kind: "disclosure", source: schoolSources.disclosure,
    sections: [{ title: "School information", list: [`CBSE affiliation number ${school.affiliation}`, "School code 75040", school.address, "Verify the current principal’s name and postal PIN with the school office."] }],
  },
};
