import type { Photo } from "@/components/elements";

export type Action = { label: string; href: string };
export type CopySection = { title: string; paragraphs?: string[]; list?: string[]; links?: Action[] };
export type PageKind =
  | "faculty" | "results" | "contact" | "calendar" | "documents" | "disclosure" | "books" | "magazines"
  | "transfers" | "news" | "gallery" | "videos" | "tour" | "timeline" | "faq" | "fees" | "sitemap" | "search"
  | "enquiry" | "visit" | "application";
export type PageEntry = {
  title: string;
  description: string;
  parent?: string;
  photo?: Photo;
  actions?: Action[];
  sections?: CopySection[];
  tiles?: Action[];
  kind?: PageKind;
  source?: string;
};
