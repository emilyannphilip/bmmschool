"use client";

import { useId, useState } from "react";
import { ArrowUpRight, FileDown, FileText, MapPin, Play } from "lucide-react";
import { ResourceCards } from "@/components/catalogue";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import type { Resource } from "@/lib/resources";

export function DocumentPreview({ item }: { item: Resource }) {
  return <Dialog>
    <DialogTrigger asChild><button type="button">Preview PDF <FileText size={15} aria-hidden="true" /><span className="sr-only"> · {item.title}</span></button></DialogTrigger>
    <DialogContent className="pdf-dialog" title={item.title} description="Preview the published PDF. Open it separately if your browser does not display embedded PDFs.">
      <iframe title={item.title + " PDF preview"} src={item.pdf} className="pdf-frame" />
      <div className="button-group mt-4">
        <Button asChild><a href={item.pdf} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight aria-hidden="true" /></a></Button>
        {item.download && <Button asChild variant="outline"><a href={item.download} download>Download PDF <FileDown aria-hidden="true" /></a></Button>}
      </div>
    </DialogContent>
  </Dialog>;
}

export function ResourceExplorer({ items }: { items: Resource[] }) {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("");
  const id = useId();
  const categories = [...new Set(items.map((item) => item.category))];
  const filtered = items.filter((item) => (!category || item.category === category) &&
    (item.title + " " + item.category + " " + (item.format ?? "")).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <>
    {items.length > 4 && <div className="filters">
      <div className="control-group"><label htmlFor={id+"text"}>Find a resource</label>
        <input className="control" id={id+"text"} type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
      {categories.length > 1 && <div className="control-group"><label htmlFor={id+"category"}>Category</label>
        <select className="control" id={id+"category"} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>{categories.map((cat) => <option key={cat}>{cat}</option>)}
        </select></div>}
    </div>}
    {items.length > 4 && <p className="filter-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "resource" : "resources"}</p>}
    {filtered.length ? <ResourceCards items={filtered} onPreview={(item) => <DocumentPreview item={item} />} /> : <p className="notice">No resources match these filters.</p>}
  </>;
}

export function MapPreview({ src, directions }: { src: string; directions: string }) {
  const [show,setShow] = useState(false);
  return <div className="map-panel">
    {show ? <iframe src={src} title="Map of BMM School in Pampady" loading="lazy" referrerPolicy="no-referrer" /> :
      <div className="embed-placeholder"><MapPin size={34} aria-hidden="true" /><h3>Find BMM in Pampady</h3>
        <div className="button-group">
          <Button onClick={() => setShow(true)}>Load Google Map</Button>
          <Button asChild variant="outline"><a href={directions}>Open directions <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </div>}
  </div>;
}

type Video = { title: string; embed: string; href: string; source: string };

export function VideoGallery({ videos }: { videos: Video[] }) {
  return <div className="card-grid">{videos.map((video) => <article className="panel" key={video.href}>
    <p className="eyebrow">School video</p><h2 className="video-title my-2">{video.title}</h2>
    <div className="button-group">
      <Dialog>
        <DialogTrigger asChild><Button><Play aria-hidden="true" />Preview Video</Button></DialogTrigger>
        <DialogContent title={video.title} description="This video loads from the school’s published YouTube destination.">
          <iframe title={video.title} className="video-frame" src={video.embed} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          <Button className="mt-4" asChild variant="outline"><a href={video.href}>Open on YouTube <ArrowUpRight aria-hidden="true" /></a></Button>
        </DialogContent>
      </Dialog>
      <Button variant="outline" asChild><a href={video.source}>School source</a></Button>
    </div>
  </article>)}</div>;
}
