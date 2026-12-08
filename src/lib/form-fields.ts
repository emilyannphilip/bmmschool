import { school } from "@/lib/site";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select" | "checkbox";
  options?: string[];
  required?: boolean;
  wide?: boolean;
  sample: string | boolean;
};
export type DemoFormKind = "enquiry" | "visit" | "contact";

const classOptions = ["LKG", "UKG", ...Array.from({ length: 12 }, (_, index) => `Class ${index + 1}`)];
const parent: Field = { name: "parent", label: "Parent or guardian name", required: true, sample: "Demo Guardian" };
const student: Field = { name: "student", label: "Student name", required: true, sample: "Demo Student" };
const entryClass: Field = { name: "entryClass", label: "Class applying for", type: "select", options: classOptions, required: true, sample: "Class 4" };
const entryYear: Field = { name: "entryYear", label: "Academic year", type: "select", options: [school.academicYear], required: true, sample: school.academicYear };
const phone: Field = { name: "phone", label: "Contact number", type: "tel", required: true, sample: "0000000000" };
const email: Field = { name: "email", label: "Email address", type: "email", required: true, sample: "demo@example.test" };
const consent: Field = { name: "consent", label: "I will use fictional details in this prototype.", type: "checkbox", required: true, wide: true, sample: true };
const message: Field = { name: "message", label: "Message", type: "textarea", wide: true, sample: "This is a fictional test message for the BMM website prototype." };

export const demoForms: Record<DemoFormKind,{ title: string; verb: string; fields: Field[] }> = {
  enquiry: { title: "Admission Enquiry", verb: "Simulate Enquiry", fields: [parent, student, entryClass, entryYear, phone, email, message, consent] },
  visit: { title: "Campus Visit Booking", verb: "Simulate Booking", fields: [
    parent, phone, email, { name: "preferredDate", label: "Preferred visit date", type: "date", required: true, sample: "" },
    { name: "time", label: "Preferred time", type: "select", options: ["Morning", "Afternoon"], required: true, sample: "Morning" },
    { ...entryClass, label: "Class of interest" },
    { name: "visitors", label: "Number of visitors", type: "number", required: true, sample: "2" },
    { ...message, label: "Additional message" }, consent,
  ] },
  contact: { title: "Contact Enquiry", verb: "Simulate Message", fields: [
    { name: "name", label: "Name", required: true, sample: "Demo Visitor" }, email, phone,
    { name: "category", label: "Enquiry category", type: "select", options: ["Admissions","Academics","Parent services","General"], required: true, sample: "General" },
    { name: "subject", label: "Subject", required: true, wide: true, sample: "Website prototype test" },
    { ...message, required: true }, consent,
  ] },
};

export const applicationSteps: { title: string; fields: Field[] }[] = [
  { title: "Student Information", fields: [
    student, { name: "birth", label: "Date of birth", type: "date", required: true, sample: "2017-01-15" }, entryClass, entryYear,
  ] },
  { title: "Parent or Guardian Information", fields: [
    parent, { name: "relationship", label: "Relationship", type: "select", options: ["Parent", "Guardian"], required: true, sample: "Parent" },
  ] },
  { title: "Academic Information", fields: [
    { name: "priorSchool", label: "Previous school, if applicable", sample: "Example Primary School" },
    { name: "priorClass", label: "Previous class, if applicable", sample: "Class 3" },
    { name: "interests", label: "Learning interests", type: "textarea", wide: true, sample: "Reading and science" },
  ] },
  { title: "Address and Contact Details", fields: [
    phone, email, { name: "address", label: "Address", type: "textarea", required: true, wide: true, sample: "10 Sample Lane, Example Town" },
    { name: "postcode", label: "Postal code", required: true, sample: "000000" },
  ] },
  { title: "Required Documents", fields: [
    { name: "proofOfAge", label: "Attach a sample proof-of-age document", type: "checkbox", required: true, wide: true, sample: true },
    { name: "priorRecord", label: "Attach a sample school record, if applicable", type: "checkbox", wide: true, sample: true },
  ] },
  { title: "Review and Confirmation", fields: [consent] },
];
