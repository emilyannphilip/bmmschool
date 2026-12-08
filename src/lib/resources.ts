import verified from "@/lib/verified-data.json";
import { legacy } from "@/lib/site";

export type Resource = { title: string; category: string; pdf?: string; download?: string; source?: string; href?: string; id?: string; format?: string };

const documents: Resource[] = verified.forms.map((entry) => ({
  title: entry.title, category: entry.category, pdf: entry.local ? `/documents/${entry.local}` : entry.pdf,
  download: entry.local ? `/documents/${entry.local}` : undefined,
  source: entry.pdf,
}));

const calendarSource = verified.disclosures.find((entry) => entry.id === 15);
export const academicCalendar: Resource = {
  title: "Academic Calendar · 2026–27", category: "Calendar", pdf: "/documents/academic-calendar.pdf",
  download: "/documents/academic-calendar.pdf", source: calendarSource?.source,
};

export const disclosureDocuments: Resource[] = verified.disclosures.map((entry) => ({
  title: entry.title, category: entry.category, id: `document-${entry.id}`,
  pdf: entry.id === 15 ? academicCalendar.pdf : entry.pdf ?? undefined,
  download: entry.id === 15 ? academicCalendar.download : undefined,
  source: entry.source,
}));

export const transferDocs: Resource[] = [
  { title: "Issued Transfer Certificates", category: "Archive", href: legacy("TC") },
  ...documents.filter((d) => d.title.startsWith("Transfer certificate")),
  ...disclosureDocuments.filter((d) => d.id === "document-20"),
];

export function documentsFor(path: string): Resource[] {
  if (path === "/resources/annual-reports") {
    return [
      { title: "Annual Report · 2025–26", category: "Reports", pdf: verified.annualReport ?? undefined, source: legacy("ANNUAL REPORT") },
      ...disclosureDocuments.filter((d) => d.id === "document-16"),
    ];
  }
  if (path === "/admissions/documents") return documents.filter((d) => d.title.startsWith("Admission application"));
  return [...documents, academicCalendar];
}
