export const school = {
  name: "BMM English Medium Senior Secondary School",
  shortName: "BMM School",
  place: "Pampady, Kottayam",
  address: "Pothenpuram P.O., Pampady, Kottayam, Kerala",
  established: 1983,
  affiliation: "930047",
  phone: "0481 250 6431",
  telephone: "+914812506431",
  email: "bmmpampady@rediffmail.com",
  original: "https://bmmschoolpampady.co.in",
  payment: "https://bmmschoolpampady.eschoolweb.org/login",
  facebook: "https://www.facebook.com/bmmpampadyofficial",
  youtube: "https://www.youtube.com/channel/UCFNU8N_LgRYWNCBFWKgvgHQ",
  directions: "https://www.google.com/maps/search/?api=1&query=BMM+English+Medium+Senior+Secondary+School+Pampady",
  academicYear: "2027–28",
} as const;

export type NavigationItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", children: [
    { label: "School History", href: "/about/history" },
    { label: "Founder and Heritage", href: "/about/founder" },
    { label: "Vision, Mission and Values", href: "/about/vision-and-mission" },
    { label: "Principal’s Message", href: "/about/principal" },
    { label: "Management and Governing Board", href: "/about/management" },
    { label: "Parent–Teacher Association", href: "/about/pta" },
    { label: "BMM Family", href: "/about/bmm-family" },
    { label: "School Rules", href: "/about/school-rules" },
  ] },
  { label: "Academics", href: "/academics", children: [
    { label: "Kindergarten", href: "/academics/kindergarten" },
    { label: "Primary School", href: "/academics/primary" },
    { label: "Middle School", href: "/academics/middle" },
    { label: "Secondary School", href: "/academics/secondary" },
    { label: "Senior Secondary School", href: "/academics/senior-secondary" },
    { label: "Curriculum and Teaching", href: "/academics/curriculum" },
    { label: "Faculty", href: "/academics/faculty" },
    { label: "Academic Results", href: "/academics/results" },
  ] },
  { label: "Admissions", href: "/admissions", children: [
    { label: "Eligibility and Procedure", href: "/admissions/procedure" },
    { label: "Online Application", href: "/admissions/apply" },
    { label: "Required Documents", href: "/admissions/documents" },
    { label: "Fee Structure", href: "/admissions/fee-structure" },
    { label: "Admission FAQs", href: "/admissions/faqs" },
    { label: "Admission Enquiry", href: "/admissions/enquiry" },
    { label: "Campus Visit", href: "/admissions/campus-visit" },
  ] },
  { label: "Campus Life", href: "/campus-life", children: [
    { label: "Infrastructure and Facilities", href: "/campus-life/facilities" },
    { label: "Sports and Recreation", href: "/campus-life/sports" },
    { label: "Clubs and Activities", href: "/campus-life/clubs" },
    { label: "Arts and Culture", href: "/campus-life/arts" },
    { label: "Hostel", href: "/campus-life/hostel" },
    { label: "Transportation", href: "/campus-life/transport" },
    { label: "Student Achievements", href: "/campus-life/achievements" },
    { label: "Photo Gallery", href: "/campus-life/gallery" },
    { label: "Video Gallery", href: "/campus-life/videos" },
  ] },
  { label: "Resources", href: "/resources", children: [
    { label: "News and Announcements", href: "/resources/news" },
    { label: "Academic Calendar", href: "/resources/calendar" },
    { label: "Circulars", href: "/resources/circulars" },
    { label: "Downloads", href: "/resources/downloads" },
    { label: "Annual Reports", href: "/resources/annual-reports" },
    { label: "School Magazine", href: "/resources/school-magazine" },
    { label: "BMM അക്ഷരക്കൂട്", href: "/resources/aksharakkoodu" },
    { label: "Transfer Certificate", href: "/resources/transfer-certificates" },
    { label: "CBSE Mandatory Public Disclosure", href: "/resources/disclosure" },
  ] },
  { label: "Contact Us", href: "/contact" },
];

export const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Sitemap", href: "/sitemap" },
];

export const admissionLink = school.original + "/submenudisplay/ADMISSION";
export const legacy = (slug: string) => school.original + "/submenudisplay/" + encodeURIComponent(slug);
