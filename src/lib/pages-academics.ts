import { photos, programmes, schoolSources } from "@/lib/content";
import { legacy } from "@/lib/site";
import type { PageEntry } from "@/lib/page-types";

const programmeNotes: Record<string, string[]> = {
  kindergarten: ["The published programme covers LKG and UKG with a play-led approach. Stories, art, music and group activities help children learn through participation.", "Ask Admissions about current entry requirements and how to download the LKG form."],
  primary: ["The school lists a primary stage supported by the language, mathematics, science and social science curriculum. Confirm the current class boundaries and textbooks with the school."],
  middle: ["BMM’s campus identifies provision for middle years. This overview describes the transition into more specialised subject learning. Confirm class boundaries and the current timetable with the school."],
  secondary: ["Secondary study leads towards the CBSE Class X examination. The school publishes year-by-year results and connects students to co-curricular opportunities."],
  "senior-secondary": ["BMM publishes Science, Commerce and Humanities pathways for Classes XI and XII. Confirm current subject combinations and availability when applying for Class XI.", "The school publishes a separate Class XI application form and describes admission as merit-based."],
};

const programmePages = Object.fromEntries(programmes.map((p) => [
  `/academics/${p.slug}`, {
    title: p.title,
    parent: "/academics",
    description: p.summary,
    photo: p.photo,
    actions: [{ label: "Explore Admissions", href: "/admissions" }],
    sections: [
      { title: "Learning at this stage", paragraphs: programmeNotes[p.slug] },
      { title: "Continue exploring", links: [
        { label: "Curriculum and Teaching", href: "/academics/curriculum" },
        { label: "School Facilities", href: "/campus-life/facilities" },
        { label: "Faculty", href: "/academics/faculty" },
      ] },
    ],
    source: schoolSources.academic,
  } satisfies PageEntry,
]));

export const academicPages: Record<string, PageEntry> = {
  "/academics": {
    title: "Academic Programmes", description: "Explore the stages of learning at BMM, from Kindergarten to Senior Secondary.", photo: photos.entrance, source: schoolSources.academic,
    tiles: programmes.map((p) => ({ label: p.title, href: `/academics/${p.slug}` })),
    sections: [{ title: "Curriculum, teachers and outcomes", links: [
      { label: "Curriculum and Teaching", href: "/academics/curriculum" },
      { label: "Meet the Faculty", href: "/academics/faculty" },
      { label: "Academic Results", href: "/academics/results" },
    ] }],
  },
  ...programmePages,
  "/academics/curriculum": {
    title: "Curriculum and Teaching", parent: "/academics", description: "Find BMM’s published curriculum, teaching approach and senior secondary pathways.", photo: photos.building,
    sections: [
      { title: "Learning through participation", paragraphs: ["The published Kindergarten programme uses a play-led approach. School activities and facilities support participation at later stages."] },
      { title: "Senior secondary subject pathways", paragraphs: ["The school publishes Science, Commerce and Humanities as pathways. Ask Admissions to confirm the detailed combinations and subject availability for the current intake."],
        links: [{ label: "Science, Commerce and Humanities", href: "/academics/senior-secondary" }, { label: "Official curriculum and textbook list", href: "/resources/disclosure" }] },
    ], source: legacy("SCHOOL CURRICULUM"),
  },
  "/academics/faculty": {
    title: "Faculty", parent: "/academics", description: "Find faculty in the school’s published department directory. Current qualifications and official portraits await school confirmation.", kind: "faculty", source: schoolSources.faculty,
  },
  "/academics/results": {
    title: "Academic Results", parent: "/academics", description: "Browse published Class X and Class XII pass rates, registered students and results by year.", kind: "results", source: schoolSources.results,
    actions: [{ label: "2026 Board Results News", href: legacy("yogaday") }, { label: "CBSE Public Disclosure", href: "/resources/disclosure" }],
    sections: [{ title: "Topper and achievement records", paragraphs: ["The school publishes topper artwork and result announcements on its official site. The Class XII 2026 aggregate figures are awaiting verification before inclusion in this table."],
      links: [{ label: "Student achievements", href: "/campus-life/achievements" }, { label: "School’s published results and artwork", href: schoolSources.results }] }],
  },
};
