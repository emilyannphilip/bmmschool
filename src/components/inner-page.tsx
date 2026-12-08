import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs, PhotoFrame, TextLink } from "@/components/elements";
import { Button } from "@/components/ui/button";
import { ProgrammeSteps, PageContent } from "@/components/page-content";
import type { PageEntry } from "@/lib/page-types";
import { pages } from "@/lib/pages";

export function InnerPage({ path, page }: { path: string; page: PageEntry }) {
  const ancestry = [];
  for (let parent = page.parent; parent && pages[parent]; parent = pages[parent].parent) {
    ancestry.unshift({ title: pages[parent].title, href: parent });
  }
  return (
    <>
      <section className="inner-hero">
        <div className="wrap">
          <Breadcrumbs items={[...ancestry, { title: page.title }]} />
          <div className={page.photo ? "grid-12" : ""}>
            <div>
              {page.parent && <p className="eyebrow">{pages[page.parent].title}</p>}
              <h1 lang={page.kind === "books" ? "ml" : undefined} className={page.kind === "books" ? "malayalam-title" : undefined}>{page.title}</h1>
              <p>{page.description}</p>
              {page.actions?.length ? <div className="button-group">{page.actions.map((item, i) => (
                <Button asChild key={item.href} variant={i ? "outline" : "primary"}><Link href={item.href}>{item.label}
                  {item.href.startsWith("https:") ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}</Link></Button>
              ))}</div> : null}
            </div>
            {page.photo && <PhotoFrame photo={page.photo} />}
          </div>
        </div>
      </section>
      <div className="wrap">
        {(path === "/admissions" || path === "/admissions/procedure") && <ProgrammeSteps />}
        {page.kind && <section className="inner-section"><PageContent kind={page.kind} path={path} /></section>}
        {page.tiles && <section className="inner-section" aria-label="Explore related pages">
          <div className={page.photo ? "card-grid card-grid--long" : "tile-list"}>
            {page.tiles.map((tile) => (
              <Link key={tile.href} href={tile.href} className={page.photo ? "panel card-link" : "tile-link"}>
                <span>{tile.label}</span><ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            ))}
          </div>
        </section>}
        {page.sections?.map((section) => (
          <section className="inner-section copy-block" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            {section.links && <div className="inner-context-links">{section.links.map((item) => <TextLink key={item.href} href={item.href}>{item.label}</TextLink>)}</div>}
          </section>
        ))}
        {page.source && <div className="page-source"><TextLink href={page.source}>Open Published School Source</TextLink></div>}
      </div>
    </>
  );
}
