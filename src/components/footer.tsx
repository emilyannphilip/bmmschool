/* eslint-disable @next/next/no-html-link-for-pages -- Static landing links avoid per-link hydration. */
import Image from "next/image";
import { ArrowUpRight, Facebook, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { footerLinks, school } from "@/lib/site";

const explore = [
  ["About BMM", "/about"], ["Academic Programmes", "/academics"], ["Campus Life", "/campus-life"], ["News and Announcements", "/resources/news"],
];
const support = [
  ["Admissions", "/admissions"], ["Fee Payment", school.payment], ["Transfer Certificate", "/resources/transfer-certificates"],
  ["CBSE Mandatory Public Disclosure", "/resources/disclosure"],
];

export function Footer() {
  return (
    <footer className="site-footer" data-dark>
      <div className="wrap footer-grid">
        <div className="footer-intro">
          <a href="/" aria-label="BMM School home"><Image src="/media/original-logo.png" alt={school.name} width={315} height={65} /></a>
          <p>A co-educational English medium school in Pampady, rooted in character and committed to academic excellence since {school.established}.</p>
          <div className="social-links">
            <a href={school.facebook} className="facebook" aria-label="BMM on Facebook"><Facebook aria-hidden="true" size={19} /></a>
            <a href={school.youtube} className="youtube" aria-label="BMM on YouTube"><Youtube aria-hidden="true" size={20} /></a>
          </div>
        </div>
        <nav aria-label="Explore BMM"><h2>Explore BMM</h2><ul>{explore.map(([title, href]) => <li key={href}><a href={href}>{title}</a></li>)}</ul></nav>
        <nav aria-label="Parent resources"><h2>Parent Resources</h2><ul>{support.map(([title, href]) => <li key={href}><a href={href}>{title}</a></li>)}</ul></nav>
        <div className="footer-contact">
          <h2>Get in Touch</h2>
          <p><MapPin size={16} aria-hidden="true" />{school.address}</p>
          <p><Phone size={16} aria-hidden="true" /><a href={`tel:${school.telephone}`}>{school.phone}</a></p>
          <p><Mail size={16} aria-hidden="true" /><a href={`mailto:${school.email}`}>{school.email}</a></p>
          <p className="footer-hours">Published office hours · Mon–Fri 10 AM–4 PM, Sat 10 AM–noon.</p>
          <a className="footer-contact-link" href="/contact">Confirm office hours <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} BMM School, Pampady.</p>
        <ul>{footerLinks.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
      </div>
    </footer>
  );
}
