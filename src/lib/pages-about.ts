import { photos, schoolSources } from "@/lib/content";
import { legacy } from "@/lib/site";
import type { PageEntry } from "@/lib/page-types";

export const aboutPages: Record<string, PageEntry> = {
  "/about": {
    title: "About BMM School",
    description: "Meet a school rooted in Pampady, shaped by its heritage and committed to learning and character since 1983.",
    photo: photos.grounds, source: schoolSources.about,
    sections: [{ title: "Our school community", paragraphs: ["BMM English Medium Senior Secondary School describes an educational community where students and staff from different backgrounds learn together. Its published mission connects academic achievement with compassion, character and service."] }],
    tiles: [
      { label: "School History", href: "/about/history" }, { label: "Founder and Heritage", href: "/about/founder" },
      { label: "Vision, Mission and Values", href: "/about/vision-and-mission" }, { label: "Principal’s Message", href: "/about/principal" },
      { label: "Management and Governing Board", href: "/about/management" }, { label: "Parent–Teacher Association", href: "/about/pta" },
      { label: "BMM Family", href: "/about/bmm-family" }, { label: "School Rules", href: "/about/school-rules" },
    ],
  },
  "/about/history": {
    title: "School History", parent: "/about", description: "BMM was established in 1983 in Pampady. Explore the milestones currently supported by the school’s public records.",
    photo: photos.aerial, kind: "timeline", source: schoolSources.about,
    sections: [{ title: "Education and character", paragraphs: ["The school’s introduction describes a commitment to respect across cultures and religious traditions, academic learning, sport, creative interests and community service."], links: [{ label: "Founder and Heritage", href: "/about/founder" }] }],
  },
  "/about/founder": {
    title: "Founder and Heritage", parent: "/about", description: "The school’s published history traces its identity to the community that established BMM in 1983.",
    photo: photos.grounds, source: schoolSources.about,
    sections: [{ title: "The name behind BMM", paragraphs: ["The school states that it was founded in honour of H. H. Baselios Marthoma Mathews I, then head of the Malankara Orthodox Church. An approved founder profile and archival portrait are awaiting school confirmation."] }],
  },
  "/about/vision-and-mission": {
    title: "Vision, Mission and Values", parent: "/about", description: "The school’s mission brings academic achievement together with compassion, strength of character and service.",
    source: legacy("MISSION & MOTTO"),
    sections: [
      { title: "Mission and motto", paragraphs: ["BMM’s published mission describes education as a way to develop compassion, character, service and excellence."] },
      { title: "Values in school life", list: ["Respect for cultural and religious traditions", "Academic and personal growth", "Creative expression and participation", "Service to the wider community"] },
    ],
  },
  "/about/principal": {
    title: "Principal’s Message", parent: "/about", description: "The current principal’s name, official portrait and approved message are awaiting confirmation from the school.",
    sections: [{ title: "Office of the Principal", paragraphs: ["For a confirmed leadership contact or an appointment, use the school office."] }],
    actions: [{ label: "Contact the School", href: "/contact" }, { label: "Official principal page", href: schoolSources.principal }],
  },
  "/about/management": {
    title: "Management and Governing Board", parent: "/about", description: "An updated, approved leadership roster and term dates are awaiting school confirmation.",
    sections: [{ title: "Governance records", paragraphs: ["The current School Management Committee document is linked from the public disclosure directory. Confirm current office-holders and dates with the school."], links: [{ label: "Public disclosure documents", href: "/resources/disclosure" }] }],
  },
  "/about/pta": {
    title: "Parent–Teacher Association", parent: "/about", description: "BMM publishes a class-grouped PTA executive list. The school office can confirm the current representatives and meeting arrangements.",
    actions: [{ label: "Open Official PTA List", href: legacy("PTA") }], source: legacy("PTA"),
    sections: [{ title: "Connect with the school", paragraphs: ["Contact the school office to learn how families can participate or to check current meeting information."], links: [{ label: "School office and enquiry", href: "/contact" }] }],
  },
  "/about/bmm-family": {
    title: "BMM Family", parent: "/about", description: "Explore the school community and its published BMM Family collection.",
    photo: photos.court, actions: [{ label: "Open Official BMM Family Collection", href: legacy("BMM FAMILY") }],
    sections: [{ title: "Explore school life", links: [{ label: "Campus Life", href: "/campus-life" }, { label: "School Gallery", href: "/campus-life/gallery" }] }],
  },
  "/about/school-rules": {
    title: "School Rules", parent: "/about", description: "Find the official information on attendance, conduct, classroom expectations, and student travel.",
    actions: [{ label: "Open Official Rules and Regulations", href: legacy("RULES & REGULATIONS") }],
    sections: [{ title: "Using the published rules", paragraphs: ["Use the school’s full published rules for official guidance. The school office can confirm the current wording, procedures and any revisions."] }],
  },
};
