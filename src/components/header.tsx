"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { navigation, school } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [dropdown, setDropdown] = useState<string>();
  const [drawer, setDrawer] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setDropdown(undefined);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="utility" data-dark>
        <div className="wrap utility-row">
          <a href={`tel:${school.telephone}`}><Phone size={13} aria-hidden="true" /><span>{school.phone}</span></a>
          <a href={`mailto:${school.email}`} className="utility-email"><Mail size={14} aria-hidden="true" />{school.email}</a>
          <div className="utility-services">
            <a href={school.payment}>Fee Payment <ArrowUpRight size={12} aria-hidden="true" /></a>
            <Link prefetch={false} href="/resources/transfer-certificates"><span className="utility-tc-label">Transfer Certificate</span><span className="utility-tc-short">TC</span></Link>
            <Link prefetch={false} href="/search" aria-label="Search website"><Search size={15} aria-hidden="true" /><span className="utility-search-label">Search</span></Link>
          </div>
        </div>
      </div>
      <div className="masthead">
        <div className="wrap main-nav">
          <Link prefetch={false} href="/" className="school-brand" onClick={() => setDropdown(undefined)}>
            <Image src="/media/crest.png" alt="" width={57} height={55} priority />
            <span><strong>BMM School</strong><small>English Medium Senior Secondary</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation" onKeyDown={(event) => {
            if (event.key === "Escape" && dropdown) {
              event.stopPropagation();
              buttonRefs.current[dropdown]?.focus();
              setDropdown(undefined);
            }
          }}>
            <ul>{navigation.map((item, index) => {
              const selected = item.href === "/" ? path === "/" : path === item.href || path.startsWith(item.href + "/");
              const expanded = dropdown === item.href;
              return (
                <li key={item.href} className={selected ? "nav-current" : ""} onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setDropdown((value) => value === item.href ? undefined : value);
                }}>
                  {item.children ? <>
                    <button ref={(node) => { buttonRefs.current[item.href] = node; }} className="nav-button"
                      aria-expanded={expanded} aria-controls={`submenu-${index}`}
                      onClick={() => setDropdown(expanded ? undefined : item.href)}>
                      {item.label}<ChevronDown aria-hidden="true" size={14} />
                    </button>
                    <ul className="desktop-submenu" id={`submenu-${index}`} hidden={!expanded}>
                      <li><Link prefetch={false} href={item.href} onClick={() => setDropdown(undefined)}>Overview</Link></li>
                      {item.children.map((child) => <li key={child.href}><Link prefetch={false} href={child.href}
                        aria-current={path === child.href ? "page" : undefined} onClick={() => setDropdown(undefined)}>{child.label}</Link></li>)}
                    </ul>
                  </> : <Link prefetch={false} href={item.href} className="nav-button" aria-current={selected ? "page" : undefined}>{item.label}</Link>}
                </li>
              );
            })}</ul>
          </nav>
          <Button className="desktop-apply" size="small" asChild><Link prefetch={false} href="/admissions/apply">Apply Now <ArrowUpRight aria-hidden="true" /></Link></Button>
          <Dialog open={drawer} onOpenChange={setDrawer}>
            <DialogTrigger asChild>
              <Button className="mobile-menu" variant="outline" size="icon" aria-label="Open navigation"><Menu aria-hidden="true" /></Button>
            </DialogTrigger>
            <DialogContent title="Explore BMM" description="School pages and parent services" className="mobile-drawer">
              <nav aria-label="Mobile navigation">
                <ul className="mobile-links">{navigation.map((item) => (
                  <li key={item.href}>{item.children ? <details>
                    <summary>{item.label}<ChevronDown size={17} aria-hidden="true" /></summary>
                    <ul>
                      <li><DialogClose asChild><Link prefetch={false} href={item.href}>Overview</Link></DialogClose></li>
                      {item.children.map((child) => <li key={child.href}><DialogClose asChild><Link prefetch={false} href={child.href}>{child.label}</Link></DialogClose></li>)}
                    </ul>
                  </details> : <DialogClose asChild><Link prefetch={false} href={item.href}>{item.label}</Link></DialogClose>}</li>
                ))}</ul>
              </nav>
              <div className="button-group mt-4">
                <DialogClose asChild><Button asChild><Link prefetch={false} href="/admissions/apply">Apply Now</Link></Button></DialogClose>
                <DialogClose asChild><Button asChild variant="outline"><Link prefetch={false} href="/search"><Search aria-hidden="true" />Search</Link></Button></DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
