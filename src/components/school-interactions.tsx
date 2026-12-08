"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUp, CalendarDays, Quote } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { dateLabel, monthLabel, schoolEvents } from "@/lib/calendar";

const milestones = [
  { year: "1983", title: "BMM is established", text: "The school’s published introduction dates its founding in Pampady to 1983.", href: "/about/founder", label: "Explore the school’s heritage" },
  { year: "2025", title: "Bhavasudha cultural conclave", text: "BMM’s public news archive records its participation and cultural achievements at the 2025 conclave.", href: "/resources/news/bhavasudha", label: "Read the Bhavasudha report" },
  { year: "2026", title: "Published CBSE results", text: "The school published its 2026 Class X results and board achievement announcement.", href: "/academics/results", label: "Explore academic results" },
];

export function HistoryTimeline() {
  const [index,setIndex] = useState(0);
  const id = useId();
  const selected = milestones[index];
  return <div className="history-timeline">
    <div className="timeline-options" role="group" aria-label="Choose a milestone">
      {milestones.map((milestone,i) => <Button key={milestone.year} aria-pressed={index===i} aria-controls={id}
        variant={index === i ? "primary" : "outline"} onClick={() => setIndex(i)}>{milestone.year}</Button>)}
    </div>
    <article className="panel timeline-panel" id={id} aria-live="polite">
      <p className="eyebrow">{selected.year}</p><h2>{selected.title}</h2><p>{selected.text}</p>
      <Link href={selected.href} className="text-link">{selected.label}<ArrowRight size={16} aria-hidden="true" /></Link>
    </article>
  </div>;
}

const months = Array.from({ length: 10 }, (_, index) => {
  const date = new Date(Date.UTC(2026,5+index,1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
});
const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

export function AcademicCalendarView() {
  const [index,setIndex] = useState(6);
  const { year, month } = months[index];
  const title = monthLabel(year,month);
  const prefix = `${year}-${String(month+1).padStart(2,"0")}`;
  const selected = schoolEvents.filter(([day]) => day.startsWith(prefix));
  const blanks = (new Date(Date.UTC(year,month,1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(year,month+1,0)).getUTCDate();
  return <div className="calendar-panel panel">
    <div className="calendar-heading">
      <Button variant="outline" size="icon" aria-label="Previous month" disabled={index === 0} onClick={() => setIndex(index-1)}><ArrowLeft aria-hidden="true" /></Button>
      <h2 aria-live="polite">{title}</h2>
      <Button variant="outline" size="icon" aria-label="Next month" disabled={index === months.length-1} onClick={() => setIndex(index+1)}><ArrowRight aria-hidden="true" /></Button>
    </div>
    <div className="calendar-grid" aria-hidden="true">
      {days.map((day) => <strong key={day}>{day}</strong>)}
      {Array.from({length:blanks},(_,index) => <span key={`blank-${index}`} />)}
      {Array.from({length},(_,index) => {
        const day = `${prefix}-${String(index+1).padStart(2,"0")}`;
        return <span className={selected.some(([value]) => value===day) ? "calendar-event" : ""} key={day}>{index+1}</span>;
      })}
    </div>
    <div aria-live="polite">
      {selected.length ? <ul className="date-list">{selected.map(([day,title]) => <li key={day}>
        <CalendarDays aria-hidden="true" size={18} /><time dateTime={day}>{dateLabel(day)}</time><span>{title}</span>
      </li>)}</ul> : <p className="muted py-3">Open the full school calendar for any additional dates in {title}.</p>}
    </div>
  </div>;
}

const testimonialTypes = ["Parent perspective", "Alumni perspective"];

export function Testimonials() {
  const [index,setIndex] = useState(0);
  return <div className="testimonial-card panel">
    <Quote size={30} aria-hidden="true" />
    <div className="testimonial-copy" aria-live="polite">
      <p className="eyebrow">{testimonialTypes[index]}</p>
      <h3>Testimonial awaiting approval</h3>
      <p>The school will supply the quotation, attribution and any approved photo.</p>
    </div>
    <div className="carousel-controls">
      <Button size="icon" variant="outline" aria-label="Previous testimonial" onClick={() => setIndex((index+1)%testimonialTypes.length)}><ArrowLeft aria-hidden="true" /></Button>
      <span>{index+1} / {testimonialTypes.length}</span>
      <Button size="icon" variant="outline" aria-label="Next testimonial" onClick={() => setIndex((index+1)%testimonialTypes.length)}><ArrowRight aria-hidden="true" /></Button>
    </div>
  </div>;
}

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const node = useRef<HTMLSpanElement>(null);
  const [display,setDisplay] = useState(value);
  useEffect(() => {
    if (!node.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const element = node.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function draw(now: number) {
        const progress = Math.min((now-start)/450,1);
        setDisplay(Math.round(value * (1 - Math.pow(1-progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);
    }, { threshold: .6 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <><span className="counter-value" ref={node} aria-hidden="true">{display}{suffix}</span><span className="sr-only">{value}{suffix}</span></>;
}

export function BackToTop() {
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 850);
    window.addEventListener("scroll",update,{passive:true});
    update();
    return () => window.removeEventListener("scroll",update);
  }, []);
  return visible ? <Button asChild variant="outline" size="icon" className="back-to-top">
    <a href="#main-content" aria-label="Back to top"><ArrowUp aria-hidden="true" /></a>
  </Button> : null;
}
