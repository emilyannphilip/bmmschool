export const schoolEvents = [
  ["2026-06-01", "Classes begin for UKG, Classes I–X and XII"],
  ["2026-06-03", "Classes begin for LKG and Class XI"],
  ["2026-06-05", "Environment Day"],
  ["2026-06-17", "Investiture"],
  ["2026-08-19", "Inter-House Quiz"],
  ["2026-08-21", "Onam Celebration"],
  ["2026-08-31", "School reopens after Onam"],
  ["2026-09-02", "Art and science exhibition"],
  ["2026-09-05", "Trividha"],
  ["2026-09-11", "BMM Quiz"],
  ["2026-09-13", "Founders’ Day"],
  ["2026-11-23", "KG Admissions Commence"],
  ["2026-11-25", "Annual Sports Day for LKG–Class IV"],
  ["2026-12-01", "First Pre-Board Examination for Classes X and XII"],
  ["2026-12-18", "Annual Day"],
  ["2026-12-28", "School Reopens After Holidays"],
  ["2027-02-17", "English Fest · Rhapsody"],
  ["2027-02-18", "Talent Day"],
  ["2027-02-19", "Graduation Day and Grandparents’ Day"],
  ["2027-03-15", "Annual Examination for Kindergarten and Classes I–VIII"],
  ["2027-03-31", "School Closes for Summer Holidays"],
] as const;

export const monthLabel = (year: number, month: number) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(year, month, 1)));

export const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
