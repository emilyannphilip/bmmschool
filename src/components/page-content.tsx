import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PhotoFrame, SectionHeading, TextLink } from "@/components/elements";
import { Button } from "@/components/ui/button";
import { ApplicationForm, DemoForm } from "@/components/demo-forms";
import { FacultyExplorer, GalleryExplorer, ResultsExplorer, SiteSearch } from "@/components/filter-views";
import { MapPreview, ResourceExplorer, VideoGallery } from "@/components/resource-explorer";
import { AcademicCalendarView, HistoryTimeline } from "@/components/school-interactions";
import { admissionSteps } from "@/lib/pages-admissions";
import { albums, campusPhotos, news, results } from "@/lib/content";
import { academicCalendar, disclosureDocuments, documentsFor, transferDocs } from "@/lib/resources";
import type { PageKind } from "@/lib/page-types";
import { pages } from "@/lib/pages";
import { navigation, school } from "@/lib/site";
import verified from "@/lib/verified-data.json";

export const faqs = [
  ["Where can I get the official admission forms?", "Use the school’s blank LKG–IX form or the separate Class XI form linked from the Application Forms and Required Documents page."],
  ["Is the online application submitted to BMM?", "The prototype demonstrates the application steps with fictional data. Contact the school for its official application channel."],
  ["How can I pay school fees?", "Fee Payment opens the school’s existing eSchool login. Confirm the effective fee schedule with the school office."],
  ["Can I arrange a real campus visit here?", "The booking form is a prototype. Contact the office to confirm availability before travelling."],
  ["Where can I find the academic calendar?", "The school’s published 2026–27 calendar is available from Resources and the public disclosure index."],
] as const;

const feeRows = [
  ["Pre-Nursery","₹1,000"],["Nursery","₹1,400"],["Classes I–IV","₹1,600"],["Classes V–VII","₹1,800"],
  ["Classes VIII–X","₹1,900"],["Classes XI–XII · Science","₹2,300"],["Classes XI–XII · Commerce and Humanities","₹2,100"],
];

export function ProgrammeSteps() {
  return <section className="inner-section">
    <SectionHeading title="How to Apply" description="Confirm the current requirements with the school before arranging an official application." />
    <ol className="admission-steps">{admissionSteps.map((step, i) => <li key={step.title} className="panel">
      <span className="step-number" aria-hidden="true">{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
    </li>)}</ol>
  </section>;
}

export function ContactInformation() {
  return <div className="contact-info">
    <div className="panel">
      <h2>School Office</h2>
      <p><MapPin size={18} aria-hidden="true" />{school.address}</p>
      <p><Phone size={18} aria-hidden="true" /><a href={`tel:${school.telephone}`}>{school.phone}</a></p>
      <p><Mail size={18} aria-hidden="true" /><a href={`mailto:${school.email}`}>{school.email}</a></p>
      <h3 className="mt-5">Working hours</h3>
      <p>The published Contact page lists Monday to Friday, 10 AM–4 PM and Saturday, 10 AM–noon. Confirm the office schedule before visiting.</p>
      <TextLink href={school.directions}>Get Directions</TextLink>
    </div>
    <MapPreview src={verified.map} directions={school.directions} />
  </div>;
}

export function OriginalAlbums() {
  return <section className="inner-section" id="original-albums">
    <SectionHeading title="Original School Albums" description="Continue to the school’s public gallery for the full albums and additional images." />
    <div className="tile-list">{albums.map((album) => <a
      href={`${school.original}/gallerysubdisplay/GENERAL/${encodeURIComponent(album.source)}/sub`}
      className="tile-link" key={album.source}>{album.title}<ArrowUpRight aria-hidden="true" size={18} /></a>)}</div>
  </section>;
}

export function NewsArchive() {
  return <>
    <SectionHeading title="Latest News and Announcements" />
    <div className="card-grid card-grid--long">
      {news.map((item) => <article key={item.href} className="panel">
        <PhotoFrame photo={item.photo} />
        <p className="eyebrow mt-3">{item.type} · {item.date}</p><h3>{item.title}</h3><p>{item.summary}</p><TextLink href={item.href}>Read more<span className="sr-only">{` about ${item.title}`}</span></TextLink>
      </article>)}
    </div>
    <div className="inner-context-links mt-5"><TextLink href="/resources/calendar">Upcoming dates and academic calendar</TextLink><TextLink href="/resources/circulars">Official circulars</TextLink></div>
  </>;
}

export function SitemapContent() {
  return <div className="sitemap-grid">
    {navigation.map((section) => <section className="panel" key={section.href}>
      <h2><Link href={section.href}>{section.label}</Link></h2>
      {!!section.children?.length && <ul>{section.children.map((entry) => <li key={entry.href}><TextLink href={entry.href}>{entry.label}</TextLink></li>)}</ul>}
    </section>)}
    <section className="panel"><h2>More pages</h2><ul>
      <li><TextLink href="/privacy">Privacy Policy</TextLink></li><li><TextLink href="/terms">Terms of Use</TextLink></li><li><TextLink href="/search">Website Search</TextLink></li>
    </ul></section>
  </div>;
}

export function PageContent({ kind, path }: { kind: PageKind; path: string }) {
  switch (kind) {
    case "faculty":
      return <><SectionHeading title="Published Faculty Directory" /><FacultyExplorer entries={verified.faculty} /></>;
    case "results":
      return <><ResultsExplorer rows={results} /><Button asChild variant="outline"><a href="/documents/results-summary.txt" download>Download published results summary</a></Button></>;
    case "documents":
      return <ResourceExplorer items={documentsFor(path)} />;
    case "disclosure":
      return <ResourceExplorer items={disclosureDocuments} />;
    case "books":
    case "magazines":
      return <ResourceExplorer items={kind === "books" ? verified.books : verified.magazines} />;
    case "transfers":
      return <><ResourceExplorer items={transferDocs} /><p className="notice mt-5">Use the school’s existing TC index for issued documents by year.</p></>;
    case "news":
      return <NewsArchive />;
    case "contact":
      return <><ContactInformation /><section className="inner-section" aria-label="Contact enquiry prototype"><DemoForm kind="contact" /></section></>;
    case "gallery":
      return <><GalleryExplorer entries={campusPhotos} /><OriginalAlbums /></>;
    case "videos":
      return <VideoGallery videos={verified.videos} />;
    case "tour":
      return <>
        <GalleryExplorer entries={campusPhotos.filter((entry) => entry.category === "Campus" || entry.category === "Sports")} />
        <p className="notice mt-5">The campus introduction video, walkthrough and drone footage are awaiting school approval.</p>
      </>;
    case "timeline":
      return <HistoryTimeline />;
    case "faq":
      return <div className="faq-list">{faqs.map(([question,answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
    case "calendar":
      return <>
        <ResourceExplorer items={[academicCalendar]} />
        <AcademicCalendarView />
        <p className="notice mt-5">These are selected dates from the published calendar. Confirm any changes with the school.</p>
      </>;
    case "fees":
      return <div className="table-shell" role="region" aria-label="Published school fees" tabIndex={0}><table className="data-table">
        <caption>Published monthly fees</caption><thead><tr><th scope="col">Stage</th><th scope="col">Monthly amount</th></tr></thead>
        <tbody>{feeRows.map(([stage,fee]) => <tr key={stage}><th scope="row">{stage}</th><td>{fee}</td></tr>)}</tbody>
      </table></div>;
    case "sitemap":
      return <SitemapContent />;
    case "search":
      return <SiteSearch entries={[
        ...Object.entries(pages).filter(([href]) => href !== "/search").map(([href, entry]) => ({ href, title: entry.title, description: entry.description, category: "School page" })),
        ...disclosureDocuments.map((item) => ({ href: "/resources/disclosure#" + item.id, title: item.title, description: "", category: "Disclosure document" })),
      ]} />;
    case "enquiry":
    case "visit":
      return <DemoForm kind={kind} />;
    case "application":
      return <ApplicationForm />;
  }
}
