import { photos, schoolSources } from "@/lib/content";
import type { PageEntry } from "@/lib/page-types";
import { legacy, school } from "@/lib/site";

export const admissionSteps = [
  { title: "Choose the entry stage", text: "Review the published requirements for LKG, Classes I–IX or Class XI." },
  { title: "Prepare your documents", text: "Check the blank application for required fields and confirm the latest document list with the office." },
  { title: "Get the applicable school form", text: "Use the separate forms for LKG–IX and Class XI. Contact the school for official submission instructions." },
  { title: "Follow up with Admissions", text: "The school can confirm assessment, merit-based placement and the next step for your application." },
];

export const admissionPages: Record<string, PageEntry> = {
  "/admissions": {
    title: "Admissions", description: `Admissions are announced for ${school.academicYear}. Find the school’s published requirements and start planning your application.`,
    photo: photos.court, source: schoolSources.admission,
    actions: [{ label: "Explore the Application", href: "/admissions/apply" }, { label: "Download Official Forms", href: "/admissions/documents" }],
    tiles: [
      { label: "Eligibility and Procedure", href: "/admissions/procedure" }, { label: "Required Documents", href: "/admissions/documents" },
      { label: "Fee Structure", href: "/admissions/fee-structure" }, { label: "Frequently Asked Questions", href: "/admissions/faqs" },
      { label: "Admission Enquiry", href: "/admissions/enquiry" }, { label: "Campus Visit", href: "/admissions/campus-visit" },
    ],
    sections: [{ title: "Application routes", paragraphs: ["The school publishes an application form for LKG–IX and a separate form for Class XI. An official submission takes place through instructions confirmed by the school office."] }],
  },
  "/admissions/procedure": {
    title: "Eligibility and Admission Procedure", parent: "/admissions", description: "Follow the school’s published admission process and check the requirements for your entry stage.",
    source: schoolSources.admission,
    sections: [
      { title: "Eligibility requirements", list: [
        "LKG applicants should be four years of age on 1 June of the school year according to the published rules.",
        "Class I applicants should have completed six years of age by 31 May. A birth certificate is required.",
        "The published admissions page describes an entrance assessment for Classes I–IX and merit-based admission in Class XI.",
        "Confirm the current intake, eligibility details and deadlines directly with the school.",
      ] },
    ],
    actions: [{ label: "Find Required Documents", href: "/admissions/documents" }, { label: "Contact Admissions", href: "/contact" }],
  },
  "/admissions/documents": {
    title: "Application Forms and Required Documents", parent: "/admissions",
    description: "Open the two blank school application forms. Confirm any current additions or deadlines with the Admissions office.",
    kind: "documents", source: schoolSources.admission,
    sections: [{ title: "Document checklist", list: ["Download the form for your entry stage.", "Class I requires a birth certificate in the published policy.", "Confirm the full supporting document list, preferred format and official submission channel with the school."] }],
  },
  "/admissions/fee-structure": {
    title: "Fee Structure", parent: "/admissions", description: "Review the school’s published fee table and confirm the effective rates for your academic year with the office.",
    kind: "fees", source: legacy("FEE STRUCTURE"),
    actions: [{ label: "Fee Payment · eSchool", href: school.payment }],
  },
  "/admissions/faqs": {
    title: "Admission FAQs", parent: "/admissions", description: "Find answers about entry stages, official forms, payment and arranging a visit.",
    kind: "faq",
  },
  "/admissions/apply": {
    title: "Online Application Prototype", parent: "/admissions",
    description: "Explore the six application steps with sample data. Use the school’s published forms for an official application.",
    kind: "application", actions: [{ label: "Download Official Application Forms", href: "/admissions/documents" }],
  },
  "/admissions/enquiry": {
    title: "Admission Enquiry", parent: "/admissions", description: "Preview the enquiry form with fictional details, or contact the school office for a real admissions question.",
    kind: "enquiry", actions: [{ label: "Call the School Office", href: `tel:${school.telephone}` }],
  },
  "/admissions/campus-visit": {
    title: "Plan a Campus Visit", parent: "/admissions", description: "Explore BMM before a visit and ask the school office to confirm available dates. Try the booking prototype with fictional details.",
    photo: photos.grounds, kind: "visit", actions: [{ label: "Get Directions", href: school.directions }, { label: "Explore the Campus", href: "/campus-life/tour" }],
  },
};
