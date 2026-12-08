import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileDown, FileText, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { results } from "@/lib/content";
import type { Resource } from "@/lib/resources";

export type Faculty = { name: string; department: string; role: string };

export function ResourceCards({ items, onPreview }: { items: Resource[]; onPreview?: (item: Resource) => ReactNode }) {
  return <div className="resource-grid">
    {items.map((item) => (
      <article key={item.id ?? item.title} id={item.id} className="resource-card panel">
        <FileText size={22} aria-hidden="true" className="resource-icon" />
        <div><p className="eyebrow">{item.category}{item.format && ` · ${item.format}`}</p><h2 lang={/[\u0D00-\u0D7F]/u.test(item.title) ? "ml" : undefined}>{item.title}</h2>
          <div className="resource-actions">
            {item.pdf && (onPreview ? onPreview(item) : <a href={item.pdf}>Open PDF <ArrowUpRight size={15} aria-hidden="true" /></a>)}
            {item.download && <a href={item.download} download>Download PDF <FileDown size={15} aria-hidden="true" /></a>}
            {item.href && <a href={item.href}>Open resource <ArrowUpRight size={15} aria-hidden="true" /></a>}
            {item.source && <a href={item.source}>Official source <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        </div>
      </article>
    ))}
  </div>;
}

export function FacultyCards({ entries }: { entries: Faculty[] }) {
  return <div className="card-grid faculty-grid">
    {entries.map((person) => <article className="panel faculty-person" key={person.name + person.department}>
      <div className="profile-icon"><UserRound aria-hidden="true" size={26} /></div>
      <div><p className="badge">{person.department}</p><h3>{person.name}</h3><p>{person.role}</p></div>
    </article>)}
  </div>;
}

export function ResultsTable({ rows }: { rows: typeof results }) {
  return <div className="table-shell" role="region" aria-label="School board results table" tabIndex={0}>
    <table className="data-table">
      <caption>Published CBSE Board Results</caption>
      <thead><tr><th scope="col">Year</th><th scope="col">Class</th><th scope="col">Registered</th><th scope="col">Passed</th><th scope="col">Pass rate</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.year + r.className}><th scope="row">{r.year}</th><td>{r.className}</td><td>{r.registered}</td><td>{r.passed}</td><td><strong>{r.rate}%</strong></td></tr>)}</tbody>
    </table>
  </div>;
}

export type GalleryEntry = { name: string; category: string; photo: { src: string; alt: string; position?: string } };

export function GalleryCards({ entries, onSelect }: {
  entries: GalleryEntry[]; onSelect?: (entry: GalleryEntry, trigger: HTMLButtonElement) => void;
}) {
  return <div className="gallery-grid">{entries.map((entry) => {
    const content = <>
      <div className="photo-frame"><Image src={entry.photo.src} alt={entry.photo.alt} fill sizes="(min-width: 900px) 30vw, (min-width: 540px) 46vw, 90vw" style={{ objectPosition: entry.photo.position }} /></div>
      <span>{entry.name}<ArrowUpRight size={16} aria-hidden="true" /></span>
    </>;
    return onSelect
      ? <button type="button" className="gallery-card" key={entry.name} onClick={(event) => onSelect(entry, event.currentTarget)}>{content}</button>
      : <Link className="gallery-card" key={entry.name} href={entry.photo.src}>{content}</Link>;
  })}</div>;
}
