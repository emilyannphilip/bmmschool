import type { Photo } from "@/components/elements";
import { legacy } from "@/lib/site";

export const photos = {
  aerial: { src: "/media/campus-overview.webp", alt: "Aerial view of the BMM School grounds and buildings in Pampady", position: "58% 52%" },
  grounds: { src: "/media/pampady-campus.webp", alt: "BMM School and its sports grounds set among the trees of Pampady", position: "56% 58%" },
  court: { src: "/media/school-courtyard.webp", alt: "Colourful outdoor courts and the school building at BMM", position: "50% 60%" },
  entrance: { src: "/media/school-front.webp", alt: "BMM’s school building as seen from the outdoor courts" },
  building: { src: "/media/academic-building.webp", alt: "Exterior of a BMM School academic building" },
  amphitheatre: { src: "/media/amphitheatre.webp", alt: "Terraced outdoor amphitheatre at BMM School" },
  pookalam: { src: "/media/onam-pookalam.webp", alt: "Detail of a colourful floral pookalam at a BMM Onam celebration" },
  books: { src: "/media/aksharakkoodu.webp", alt: "Cover of the BMM Aksharakkoodu reading and listening collection", position: "50% 18%" },
} satisfies Record<string, Photo>;

export const programmes = [
  { slug: "kindergarten", title: "Kindergarten", range: "LKG and UKG", photo: photos.court, summary: "A play-led start with art, music, stories and shared discovery." },
  { slug: "primary", title: "Primary School", range: "Primary years", photo: photos.entrance, summary: "Build confidence in core subjects and the habits of independent learning." },
  { slug: "middle", title: "Middle School", range: "Middle years", photo: photos.building, summary: "Develop subject knowledge, curiosity and confidence as learning broadens." },
  { slug: "secondary", title: "Secondary School", range: "Secondary years", photo: photos.amphitheatre, summary: "Deepen understanding across the curriculum and prepare for CBSE Class X." },
  { slug: "senior-secondary", title: "Senior Secondary School", range: "Classes XI and XII", photo: photos.grounds, summary: "Explore Science, Commerce and Humanities pathways for study beyond school." },
];

export const facilities = [
  { slug: "science-labs", title: "Science Laboratories", summary: "The school lists practical facilities for chemistry, biology and physics.", photo: photos.building },
  { slug: "computer-lab", title: "Computer Laboratory", summary: "A space for hands-on work with computers and digital learning.", photo: photos.entrance },
  { slug: "library", title: "Library", summary: "Ask the school for confirmed collection and access details." },
  { slug: "audio-visual-room", title: "Audio Visual Room", summary: "Multimedia resources support classroom teaching and demonstrations." },
  { slug: "classrooms", title: "Classrooms", summary: "Campus blocks serve different stages of the school.", photo: photos.court },
  { slug: "sports", title: "Sports Facilities", summary: "Outdoor courts and space for physical education and recreation.", photo: photos.court },
  { slug: "hostel", title: "Hostel", summary: "The school lists hostel facilities for boys and girls. Confirm current availability." },
  { slug: "transport", title: "Transportation", summary: "School buses serve different localities. Confirm routes and timings with the office." },
] satisfies { slug: string; title: string; summary: string; photo?: Photo }[];

export const results = [
  { year: 2026, className: "Class X", registered: 69, passed: 69, rate: 100 },
  { year: 2025, className: "Class X", registered: 102, passed: 102, rate: 100 },
  { year: 2024, className: "Class X", registered: 103, passed: 103, rate: 100 },
  { year: 2025, className: "Class XII", registered: 75, passed: 75, rate: 100 },
  { year: 2024, className: "Class XII", registered: 74, passed: 74, rate: 100 },
  { year: 2023, className: "Class XII", registered: 97, passed: 97, rate: 100 },
];

export const news = [
  { type: "Upcoming Events", title: "Annual Day", date: "18 December 2026", summary: "Listed on the school’s 2026–27 academic calendar. Confirm the schedule with the office.", href: "/resources/calendar", photo: photos.court },
  { type: "Latest News", title: "CBSE board results", date: "2026 results", summary: "Explore the school’s published Class X and XII results and year-by-year records.", href: "/academics/results", photo: photos.building },
  { type: "Latest News", title: "Bhavasudha cultural achievements", date: "2025 and 2026", summary: "Revisit BMM’s participation and achievements at the Central Sahodaya cultural conclave.", href: "/resources/news/bhavasudha", photo: photos.amphitheatre },
  { type: "Important Announcements", title: "Applications for 2027–28", date: "Academic year 2027–28", summary: "Explore eligibility and the school’s forms for LKG–IX and Class XI.", href: "/admissions", photo: photos.grounds },
];

export const albums = [
  { title: "Merit Day", category: "Events", source: "MERIT DAY 2026" },
  { title: "Children’s Day", category: "Events", source: "CHILDERNS DAY" },
  { title: "BMM Fest", category: "Culture", source: "BMM FEST" },
  { title: "Onam Celebration", category: "Culture", photo: photos.pookalam, source: "ONAM CELEBRATION" },
  { title: "Labs", category: "Learning", source: "LABS" },
  { title: "Clubs", category: "Learning", source: "CLUBS" },
  { title: "Around Campus", category: "Campus", photo: photos.court, source: "GENERAL" },
  { title: "Kerala Piravi", category: "Culture", source: "KERALA PIRAVI" },
] satisfies { title: string; category: string; source: string; photo?: Photo }[];

export const campusPhotos = [
  { name: "Campus from above", category: "Campus", photo: photos.aerial },
  { name: "Outdoor courts", category: "Sports", photo: photos.court },
  { name: "Outdoor amphitheatre", category: "Campus", photo: photos.amphitheatre },
  { name: "Onam pookalam", category: "Culture", photo: photos.pookalam },
  { name: "School building", category: "Campus", photo: photos.building },
  { name: "Aksharakkoodu", category: "Learning", photo: photos.books },
];

export const schoolSources = {
  about: legacy("About Us"), academic: legacy("Courses Offered"), results: legacy("RESULT 2020"),
  admission: legacy("ADMISSION"), activities: legacy("activities"), facilities: legacy("OUR FACILITES.."),
  disclosure: legacy("MANDATORY DISCLOSURE"), principal: legacy("about-us"), faculty: legacy("FACULTIES"),
};
