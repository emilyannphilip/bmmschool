import { facilities, photos, schoolSources } from "@/lib/content";
import type { Photo } from "@/components/elements";
import type { PageEntry } from "@/lib/page-types";
import { legacy, school } from "@/lib/site";

export function facilityHref(slug: string) {
  return ["sports","hostel","transport"].includes(slug) ? `/campus-life/${slug}` : `/campus-life/facilities/${slug}`;
}

const facilityPages = Object.fromEntries(facilities.filter((f) => !["sports", "hostel", "transport"].includes(f.slug)).map((f) => [
  facilityHref(f.slug), {
    title: f.title, parent: "/campus-life/facilities", description: f.summary, source: schoolSources.facilities,
    photo: ("photo" in f ? f.photo : undefined) as Photo | undefined,
    sections: [{ title: "Explore the campus", paragraphs: [f.slug === "library"
      ? "The published faculty directory includes library staff. The library’s holdings, hours and visiting arrangements are awaiting confirmation."
      : "Contact the school to check current facilities, access and available activities for your child’s stage."],
      links: [{ label: "Visit BMM", href: "/admissions/campus-visit" }, { label: "Campus photographs", href: "/campus-life/gallery" }] }],
  } satisfies PageEntry,
]));

export const campusPages: Record<string, PageEntry> = {
  "/campus-life": {
    title: "Life at BMM", description: "Explore the school’s facilities, cultural life, sports, clubs and student achievements.", photo: photos.court,
    actions: [{ label: "Explore the Campus", href: "/campus-life/tour" }, { label: "Plan a Visit", href: "/admissions/campus-visit" }],
    tiles: [
      { label: "Infrastructure and Facilities", href: "/campus-life/facilities" }, { label: "Sports and Recreation", href: "/campus-life/sports" },
      { label: "Clubs and Activities", href: "/campus-life/clubs" }, { label: "Arts and Culture", href: "/campus-life/arts" },
      { label: "Photo Gallery", href: "/campus-life/gallery" }, { label: "Video Gallery", href: "/campus-life/videos" },
    ], source: schoolSources.activities,
  },
  "/campus-life/facilities": {
    title: "Infrastructure and Facilities", parent: "/campus-life", description: "Find published information on labs, classrooms, outdoor space, hostel and school transport.", photo: photos.aerial,
    tiles: facilities.map((item) => ({ label: item.title, href: facilityHref(item.slug) })),
    source: schoolSources.facilities,
  },
  ...facilityPages,
  "/campus-life/sports": {
    title: "Sports and Recreation", parent: "/campus-life", description: "Outdoor courts and sports spaces support physical activity and recreation.", photo: photos.court,
    sections: [{ title: "Sports at BMM", paragraphs: ["The school’s published materials describe sport as an opportunity for fitness, teamwork and leadership. Confirm current coaching and activities with the office."],
      links: [{ label: "School Activities", href: "/campus-life/clubs" }, { label: "Published Sports Corner", href: legacy("Sports Corner") }] }],
  },
  "/campus-life/clubs": {
    title: "Clubs and Activities", parent: "/campus-life", description: "Explore creative, academic and service activities through the school’s published event archive.",
    photo: photos.amphitheatre,
    sections: [{ title: "Participation and service", paragraphs: ["BMM’s published activities include science and humanities events, Optazia commerce events, school celebrations and Nalla Paadam. Contact the school for a current club timetable."],
      list: ["Science exhibitions and academic events", "Creative arts and school celebrations", "Leadership, community and social service activities"] }],
    actions: [{ label: "Official Activities Archive", href: schoolSources.activities }],
  },
  "/campus-life/arts": {
    title: "Arts and Cultural Activities", parent: "/campus-life", description: "Cultural celebrations, performance, arts and student publications bring the school community together.", photo: photos.pookalam,
    actions: [{ label: "Explore the Photo Gallery", href: "/campus-life/gallery" }, { label: "BMM Aksharakkoodu", href: "/resources/aksharakkoodu" }],
    sections: [{ title: "Celebrations and cultural events", paragraphs: ["The school has published Onam and Kerala Piravi albums and reports from the Bhavasudha cultural conclave."],
      links: [{ label: "Bhavasudha news", href: "/resources/news/bhavasudha" }] }],
  },
  "/campus-life/hostel": {
    title: "Hostel", parent: "/campus-life", description: "The school lists hostel facilities for boys and girls, overseen by a warden and teachers.",
    sections: [{ title: "Confirm current availability", paragraphs: ["Contact the school for current hostel eligibility, availability, supervision arrangements and charges."], links: [{ label: "Contact the Office", href: "/contact" }] }], source: schoolSources.facilities,
  },
  "/campus-life/transport": {
    title: "School Transportation", parent: "/campus-life", description: "BMM publishes information about its bus service for students from different localities.",
    sections: [{ title: "Routes and timings", paragraphs: ["Discuss current pick-up points, schedules and availability with the school before arranging transport."], links: [{ label: "Contact the Office", href: "/contact" }] }], source: schoolSources.facilities,
  },
  "/campus-life/achievements": {
    title: "Student Achievements", parent: "/campus-life", description: "Find the school’s public academic results, festival reports and activities archive.", photo: photos.amphitheatre,
    tiles: [
      { label: "CBSE Academic Results", href: "/academics/results" }, { label: "Bhavasudha Cultural Achievements", href: "/resources/news/bhavasudha" },
      { label: "Sports and Recreation", href: "/campus-life/sports" }, { label: "Official Event and Achievement Archive", href: schoolSources.activities },
    ],
    sections: [{ title: "Achievement archive", paragraphs: ["Individual profiles, competitive examination outcomes and approved topper photographs will be added when the school confirms the records and image permissions."] }],
  },
  "/campus-life/gallery": {
    title: "Photo Gallery", parent: "/campus-life", description: "Browse published BMM campus and activity photos, with links to the school’s original albums.",
    kind: "gallery", source: school.original + "/viewgallery",
  },
  "/campus-life/videos": {
    title: "Video Gallery", parent: "/campus-life", description: "Watch selected videos linked from the school’s public activity and news pages.",
    kind: "videos", actions: [{ label: "Official BMM YouTube Channel", href: school.youtube }],
  },
  "/campus-life/tour": {
    title: "Explore the BMM Campus", parent: "/campus-life", description: "Take a photo-led look at the school grounds and plan a visit to Pampady.", photo: photos.grounds,
    kind: "tour", actions: [{ label: "Plan a Visit", href: "/admissions/campus-visit" }, { label: "Get Directions", href: school.directions }],
  },
};
