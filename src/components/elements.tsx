import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, ImageOff } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Photo = { src: string; alt: string; position?: string };

export function PhotoFrame({ photo, className, sizes = "(min-width: 900px) 40vw, 90vw" }: {
  photo?: Photo;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("photo-frame", className)}>
      {photo ? <Image src={photo.src} alt={photo.alt} fill sizes={sizes} style={{ objectPosition: photo.position }} />
        : <span className="photo-placeholder"><ImageOff aria-hidden="true" /> School photo awaiting approval</span>}
    </div>
  );
}

export function SectionHeading({ label, title, description, className }: {
  label?: string; title: string; description?: string; className?: string;
}) {
  return (
    <div className={cn("section-heading", className)}>
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a className={cn("text-link", className)} href={href}>{children}<ArrowUpRight aria-hidden="true" size={16} /></a>;
}

export function Breadcrumbs({ items }: { items: { title: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        <li><Link prefetch={false} href="/">Home</Link></li>
        {items.map((item) => (
          <li key={item.title}><ChevronRight size={14} aria-hidden="true" />
            {item.href ? <Link prefetch={false} href={item.href}>{item.title}</Link> : <span aria-current="page">{item.title}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
