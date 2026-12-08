/* eslint-disable @next/next/no-html-link-for-pages -- Static landing links avoid per-link hydration. */
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Compass,
  Download, FileText, GraduationCap, HandHeart, Landmark, Lightbulb, MapPin,
  Megaphone, Receipt, ScrollText, ShieldCheck, Sparkles, Sprout, Trophy, UsersRound,
} from "lucide-react";
import { PhotoFrame, SectionHeading, TextLink } from "@/components/elements";
import { Button } from "@/components/ui/button";
import { FormDialog } from "@/components/form-dialog";
import { Counter, Testimonials } from "@/components/school-interactions";
import { facilities, news, photos, programmes } from "@/lib/content";
import { school } from "@/lib/site";

const quickLinks = [
  ["Admissions", "/admissions", GraduationCap],
  ["Fee Payment", school.payment, Receipt],
  ["Academic Calendar", "/resources/calendar", CalendarDays],
  ["Circulars", "/resources/circulars", Megaphone],
  ["Transfer Certificate", "/resources/transfer-certificates", ScrollText],
  ["Downloads", "/resources/downloads", Download],
] as const;

const values = [
  [BookOpen,"Academic excellence"],[ShieldCheck,"Values and character"],[UsersRound,"Dedicated educators"],
  [Lightbulb,"Creativity and innovation"],[Sprout,"Holistic development"],
  [Trophy,"Sports and cultural opportunities"],[HandHeart,"A supportive learning environment"],
] as const;

const selectedFacilities = [facilities[0],facilities[5],facilities[1],facilities[3],facilities[2],facilities[4],facilities[6],facilities[7]];

export default function HomePage() {
  return (
    <>
      <section className="home-hero" data-dark aria-labelledby="home-heading">
        <picture className="hero-picture">
          <source media="(max-width: 640px)" srcSet="/media/campus-hero-mobile.webp" />
          {/* The responsive files are precompressed and the mobile frame is composed separately. */}
          <img src="/media/campus-hero-wide-1200.webp"
            srcSet="/media/campus-hero-wide-1200.webp 1200w, /media/campus-hero-wide-1920.webp 1920w"
            sizes="100vw" width={1920} height={1000} alt={photos.aerial.alt}
            fetchPriority="high" loading="eager" className="hero-photo" />
        </picture>
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-location"><MapPin size={15} aria-hidden="true" /> {school.place} <span>Established {school.established}</span></p>
            <h1 id="home-heading">Rooted in Values.<br /><em>Inspired by Excellence.</em></h1>
            <p className="hero-description">Empowering young minds through knowledge, character, creativity and holistic education.</p>
            <div className="button-group">
              <Button variant="gold" asChild><a href="/admissions">Apply for Admission <ArrowRight aria-hidden="true" /></a></Button>
              <Button variant="light" asChild><a href="/campus-life">Explore Our Campus <ArrowDownRight aria-hidden="true" /></a></Button>
            </div>
          </div>
          <div className="hero-caption"><span />The BMM campus, Pampady</div>
        </div>
      </section>

      <section className="admissions-announcement" aria-labelledby="announcement-heading">
        <div className="wrap announcement-row">
          <div className="announcement-icon"><CalendarDays aria-hidden="true" size={25} /></div>
          <div>
            <h2 id="announcement-heading">Admissions Open for {school.academicYear}</h2>
            <p>Explore the admission process and application forms for LKG–IX and Class XI.</p>
          </div>
          <Button asChild><a href="/admissions">Apply Now <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </section>

      <nav className="quick-access" aria-label="Quick access">
        <div className="wrap quick-grid">
          {quickLinks.map(([title,url,Icon],index) => (
            <a href={url} className="quick-link" key={title}>
              <span className={`quick-icon quick-tone-${index % 3}`}><Icon size={22} aria-hidden="true" /></span>
              <span>{title}</span><ArrowUpRight className="quick-arrow" size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      <section className="section surface-ivory">
        <div className="wrap grid-12 welcome-grid">
          <div className="welcome-photo">
            <PhotoFrame photo={photos.entrance} />
            <span className="founding-tag"><Landmark size={22} aria-hidden="true" /><span><strong>1983</strong><small>Founded in Pampady</small></span></span>
          </div>
          <div className="welcome-copy">
            <SectionHeading label="Welcome to BMM School" title="More Than a School. A Foundation for Life." />
            <p>BMM English Medium Senior Secondary School has welcomed students from different backgrounds since 1983. Our approach brings academic learning together with character, creative expression and service to the community.</p>
            <p>From the earliest years to senior secondary, students have space to discover their interests and grow through study, sport and the arts.</p>
            <TextLink href="/about/history">Discover Our Story</TextLink>
          </div>
        </div>
      </section>

      <section className="school-numbers" aria-label="BMM in Numbers">
        <div className="wrap numbers-grid">
          <div><strong>{school.established}</strong><span>Year established</span></div>
          <div><strong><Counter value={100} suffix="%" /></strong><span>Class X pass rate · 2026</span></div>
          <div><strong><Counter value={69} /></strong><span>Class X students passed · 2026</span></div>
          <div><strong><Counter value={3} /></strong><span>Senior secondary pathways</span></div>
        </div>
        <div className="wrap numbers-source">
          <TextLink href="/academics/results">View published school results</TextLink><p>Faculty, enrolment and alumni figures await school confirmation.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split-heading"><SectionHeading label="Academic Programmes" title="Every Stage. Every Possibility."
            description="Explore each stage of the school journey, from early discovery to senior secondary pathways." />
            <TextLink href="/academics">Explore academics</TextLink></div>
          <div className="programme-grid">
            {programmes.map((item) => (
              <article key={item.slug} className="programme-card">
                <PhotoFrame photo={item.photo} sizes="(max-width: 375px) 90vw, (max-width: 640px) 45vw, (max-width: 1120px) 31vw, 18vw" />
                <div><p className="eyebrow">{item.range}</p><h3>{item.title}</h3><p>{item.summary}</p>
                  <TextLink href={`/academics/${item.slug}`}>Explore Programme<span className="sr-only">{` · ${item.title}`}</span></TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-ivory">
        <div className="wrap grid-12 values-grid">
          <div><SectionHeading label="Why Choose BMM?" title="Education Beyond the Classroom."
            description="The school pairs academic learning with opportunities for creativity, character and participation." />
            <TextLink href="/about/vision-and-mission">Explore our values</TextLink></div>
          <ul>{values.map(([Icon,title]) => <li key={title}><Icon size={21} aria-hidden="true" /><span>{title}</span></li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-12 principal-grid">
          <div className="principal-visual"><Landmark size={39} aria-hidden="true" /><span>Official portrait awaiting approval</span></div>
          <div><SectionHeading label="Principal’s Message" title="A Message from the Principal’s Office." />
            <p className="muted">The current principal’s profile, portrait and message are awaiting school confirmation.</p>
            <TextLink href="/about/principal">Read Full Message</TextLink>
          </div>
        </div>
      </section>

      <section className="section surface-ivory">
        <div className="wrap">
          <div className="split-heading"><SectionHeading label="Campus and Infrastructure" title="Spaces That Inspire."
            description="Discover the places where BMM students learn, practise, perform and play." />
            <TextLink href="/campus-life/facilities">View all facilities</TextLink></div>
          <div className="facilities-bento">
            {selectedFacilities.map((item,index) => (
              <a key={item.slug} className={`facility-slot facility-slot-${index + 1}${"photo" in item ? " facility-slot--photo" : ""}`}
                href={item.slug === "sports" || item.slug === "hostel" || item.slug === "transport" ? `/campus-life/${item.slug}` : `/campus-life/facilities/${item.slug}`}>
                {"photo" in item && item.photo && <PhotoFrame photo={item.photo} />}
                <div><h3>{item.title}</h3><p>{item.summary}</p><ArrowUpRight size={17} aria-hidden="true" /></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section results-band dark" data-dark>
        <div className="wrap grid-12">
          <div><SectionHeading label="Academic Excellence and Achievements" title="Celebrating Excellence, Inspiring Generations."
            description="See the school’s published CBSE outcomes and revisit academic, sports and cultural achievements." />
            <Button variant="gold" asChild><a href="/academics/results">Explore Academic Results <ArrowRight aria-hidden="true" /></a></Button>
          </div>
          <div className="result-preview">
            <div><span>CBSE Class X · 2026</span><strong>100%</strong><small>Published pass rate</small></div>
            <div><span>CBSE Class XII · 2025</span><strong>100%</strong><small>Published pass rate</small></div>
            <a href="/campus-life/achievements">Sports, cultural and student achievements <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-12 life-grid">
          <PhotoFrame photo={photos.pookalam} />
          <div><SectionHeading label="Life at BMM" title="Beyond Books. Beyond Boundaries."
            description="Sport, cultural celebrations, clubs, science exhibitions, leadership and social service are part of the school’s published activities." />
            <div className="life-links">
              <TextLink href="/campus-life/clubs">Clubs, leadership and activities</TextLink>
              <TextLink href="/campus-life/arts">Arts and cultural programmes</TextLink>
              <TextLink href="/resources/aksharakkoodu"><span lang="ml">BMM അക്ഷരക്കൂട്</span></TextLink>
            </div>
            <Button variant="outline" asChild><a href="/campus-life">Explore Campus Life <ArrowRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </section>

      <section className="section surface-ivory">
        <div className="wrap">
          <div className="split-heading"><SectionHeading label="News, Events and Announcements" title="What’s Happening at BMM." />
            <TextLink href="/resources/news">All news and announcements</TextLink></div>
          <div className="card-grid card-grid--long news-grid">
            {news.map((item) => (
              <article className="panel" key={item.href}>
                <PhotoFrame photo={item.photo} />
                <div className="news-meta"><span>{item.type}</span><span>{item.date}</span></div>
                <h3>{item.title}</h3><p>{item.summary}</p>
                <TextLink href={item.href}>Read More<span className="sr-only">{` about ${item.title}`}</span></TextLink>
              </article>
            ))}
          </div>
          <div className="notice notice-links"><FileText size={20} aria-hidden="true" /><span>Find term dates and public notices in the parent resources.</span>
            <TextLink href="/resources/calendar">Academic Calendar</TextLink><TextLink href="/resources/circulars">Official Circulars</TextLink></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-12 tour-grid">
          <PhotoFrame photo={photos.grounds} />
          <div><SectionHeading label="Visit Our Campus" title="Experience BMM."
            description="Explore the campus through school photography, or plan a visit to Pampady." />
            <p className="notice mb-4">Campus video and walkthrough footage are awaiting school approval.</p>
            <div className="button-group">
              <Button asChild><a href="/campus-life/tour"><Compass aria-hidden="true" />Virtual Tour</a></Button>
              <FormDialog kind="visit" label="Schedule a Campus Visit" />
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-ivory">
        <div className="wrap">
          <SectionHeading label="Parent and Alumni Perspectives" title="Voices of Our Community." />
          <Testimonials />
        </div>
      </section>

      <section className="admissions-cta" data-dark>
        <div className="wrap grid-12">
          <div><p className="eyebrow eyebrow--on-dark"><Sparkles size={15} aria-hidden="true" /> Admissions {school.academicYear}</p>
            <h2>Start Your Journey with BMM.</h2><p>Find the right next step for your family.</p></div>
          <div className="button-group">
            <Button variant="gold" asChild><a href="/admissions/apply">Apply Now <ArrowRight aria-hidden="true" /></a></Button>
            <FormDialog kind="enquiry" label="Admission Enquiry" variant="light" />
            <FormDialog kind="visit" label="Book a Campus Visit" variant="light" />
            <Button variant="light" asChild><a href="/contact">Contact Admissions</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}
