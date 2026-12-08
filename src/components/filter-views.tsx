"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { FacultyCards, GalleryCards, ResultsTable, type Faculty, type GalleryEntry } from "@/components/catalogue";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { results } from "@/lib/content";

export function FacultyExplorer({ entries }: { entries: Faculty[] }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const id = useId();
  const departments = [...new Set(entries.map((entry) => entry.department))];
  const filtered = entries.filter((entry) => (!department || entry.department === department) &&
    (entry.name + " " + entry.role).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <>
    <div className="filters">
      <div className="control-group"><label htmlFor={id+"name"}>Search faculty by name</label>
        <input className="control" id={id+"name"} type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
      <div className="control-group"><label htmlFor={id+"dep"}>Department</label>
        <select className="control" id={id+"dep"} value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="">All departments</option>{departments.map((dept) => <option key={dept}>{dept}</option>)}
        </select></div>
    </div>
    <p className="filter-count" aria-live="polite">{filtered.length} in the published directory</p>
    {filtered.length ? <FacultyCards entries={filtered} /> : <p className="notice">No faculty entries match these filters.</p>}
  </>;
}

export function ResultsExplorer({ rows }: { rows: typeof results }) {
  const [year,setYear] = useState("");
  const [className,setClass] = useState("");
  const id = useId();
  const years = [...new Set(rows.map((row) => row.year))].sort((a,b) => b - a);
  const filtered = rows.filter((row) => (!year || String(row.year) === year) && (!className || row.className === className));
  return <>
    <div className="filters">
      <div className="control-group"><label htmlFor={id+"year"}>Result year</label>
        <select id={id+"year"} className="control" value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">All years</option>{years.map((item) => <option key={item}>{item}</option>)}
        </select></div>
      <div className="control-group"><label htmlFor={id+"class"}>Class</label>
        <select id={id+"class"} className="control" value={className} onChange={(e) => setClass(e.target.value)}>
          <option value="">Both classes</option><option>Class X</option><option>Class XII</option>
        </select></div>
    </div>
    <p className="filter-count" aria-live="polite">{filtered.length} published {filtered.length === 1 ? "record" : "records"}</p>
    {filtered.length ? <ResultsTable rows={filtered} /> : <p className="notice">No published record is available for this selection.</p>}
  </>;
}

export function GalleryExplorer({ entries }: { entries: GalleryEntry[] }) {
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const id = useId();
  const categories = [...new Set(entries.map((entry) => entry.category))];
  const filtered = entries.filter((entry) => !category || entry.category === category);
  const active = selected === null ? undefined : filtered[selected];
  function move(step: number) {
    setSelected((previous) => previous === null ? null : (previous + step + filtered.length) % filtered.length);
  }
  return <>
    <div className="filters">
      <div className="control-group"><label htmlFor={id}>Photo category</label>
        <select className="control" id={id} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}
        </select></div>
    </div>
    <GalleryCards entries={filtered} onSelect={(entry, node) => { trigger.current = node; setSelected(filtered.indexOf(entry)); }} />
    <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
      <DialogContent title={active?.name ?? "Gallery preview"} description="Use the previous and next controls or arrow keys to browse the current category."
        className="gallery-dialog" onCloseAutoFocus={(event) => { event.preventDefault(); trigger.current?.focus(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        {active && <div className="lightbox-frame"><Image src={active.photo.src} alt={active.photo.alt} fill sizes="(min-width: 800px) 75vw, 93vw" /></div>}
        <div className="carousel-controls">
          <Button variant="outline" size="icon" aria-label="Previous photo" onClick={() => move(-1)} disabled={filtered.length < 2}><ArrowLeft aria-hidden="true" /></Button>
          <p aria-live="polite">{selected !== null && `${selected+1} of ${filtered.length}`}</p>
          <Button variant="outline" size="icon" aria-label="Next photo" onClick={() => move(1)} disabled={filtered.length < 2}><ArrowRight aria-hidden="true" /></Button>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}

export type SearchEntry = { title: string; description: string; href: string; category: string };

export function SiteSearch({ entries }: { entries: SearchEntry[] }) {
  const id = useId();
  const [query,setQuery] = useState("");
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = words.length ? entries.filter((entry) => {
    const text = (entry.title + " " + entry.description + " " + entry.category).toLocaleLowerCase();
    return words.every((word) => text.includes(word));
  }) : [];
  return <div className="local-search">
    <div className="control-group"><label htmlFor={id}>Search school pages and resources</label>
      <div className="search-input"><Search size={20} aria-hidden="true" />
        <input type="search" className="control" id={id} placeholder="Try admissions, calendar or transfer certificate" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
    </div>
    {!words.length ? <p className="muted">Enter a keyword to find matching pages and school documents.</p> :
      <p className="filter-count" aria-live="polite">{results.length} {results.length === 1 ? "result" : "results"}</p>}
    <ul className="search-results">{results.map((item) => <li key={item.href + item.title}>
      <p className="eyebrow">{item.category}</p><h2><Link href={item.href}>{item.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></h2>
      {item.description && <p className="muted">{item.description}</p>}
    </li>)}</ul>
    {!!words.length && !results.length && <p className="notice">No matches. Try a broader keyword or open the <Link className="underline" href="/sitemap">sitemap</Link>.</p>}
  </div>;
}
