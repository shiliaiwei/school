export const site = {
  name: "SNP International School",
  shortName: "SNP",
  tagline: "International School",
  locationLine: "Cambodia · Since 2013",
  description: "SNP International School in Siem Reap, Cambodia. Kindergarten, Grades 1 to 12, English and computer skills. Safe, caring, quality education since 2013. Book a tour.",
  url: "https://snpis.eu.cc",
  logo: "/images/brand/snp-logo-transparent.png",
  phone: "+855 (0) 88 22 99 472",
  phoneHref: "tel:+855882299472",
  phone2: "+855 (0) 93 466 578",
  phone2Href: "tel:+85593466578",
  email: "snpisdirector@gmail.com",
  infoEmail: "info@snpinternationalschool.tech",
  address: "Kouk Thnout Village, Kandaek Commune, Prasat Bakong District, Siem Reap, Cambodia.",
  campus: "SNP Trapeang Tim Campus",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=SNP+International+School+Prasat+Bakong+Siem+Reap",
} as const;

export const quickLinks = [
  { label: "Application", ariaLabel: "Application Form", href: "/admissions", icon: "form", side: "left" },
  { label: "Reenrol", ariaLabel: "Reenrolment Form", href: "/admissions", icon: "check", side: "left", hideOnPhone: true },
  { label: "Admissions", ariaLabel: "Admissions", href: "/admissions", icon: "school", side: "left" },
  { label: "Inquire", ariaLabel: "Inquire Now", href: "/contact", icon: "question", side: "right" },
  { label: "Tour", ariaLabel: "Book a Tour", href: "/book-tour", icon: "calendar", side: "right" },
  { label: "Campus", ariaLabel: "Campus View", href: "/campus-view", icon: "pin", side: "right", hideOnPhone: true },
] as const;

export type NavChild = { label: string; href: string; text: string };
export type NavLink = { label: string; href: string; children?: readonly NavChild[] };

// Main titles only. Detail stays in hover / tap dropdowns, inspired by
// university navigation structure, using SNP collected information only.
// This typed shape is the future realtime API contract: an API can return
// the same NavLink[] and the header needs no redesign.
export const navLinks: readonly NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About", href: "/about",
    children: [
      { label: "Founder Message", href: "/about#founder", text: "Founder and Managing Director" },
      { label: "Mission and Values", href: "/about#mission", text: "Quality education, character first" },
      { label: "School Structure", href: "/about#structure", text: "Simple, official management" },
      { label: "Our Teachers", href: "/about#teachers", text: "Strong learning, caring guidance" },
      { label: "Our Staff", href: "/about#staff", text: "Safe, clean, supported campus" },
    ],
  },
  {
    label: "Academics", href: "/academics",
    children: [
      { label: "Kindergarten", href: "/academics#kindergarten", text: "Play, language and confidence" },
      { label: "Primary · Grades 1-6", href: "/academics#primary", text: "English, Khmer and strong basics" },
      { label: "Secondary · Grades 7-12", href: "/academics#secondary", text: "Knowledge, skills and future ready" },
      { label: "English Program", href: "/academics#english", text: "Children and General English A1-C1" },
      { label: "Computer Skills", href: "/academics#computer", text: "Typing, Office, coding and safety" },
      { label: "Class Times", href: "/academics#class-times", text: "Morning, afternoon, evening, weekend" },
      { label: "Key Stages", href: "/key-stages", text: "Age, year group and curriculum pathway" },
      { label: "School Calendar", href: "/school-calendar", text: "Demo full-year academic calendar" },
    ],
  },
  {
    label: "Admissions", href: "/admissions",
    children: [
      { label: "How to Enroll", href: "/admissions#enroll", text: "Six simple steps" },
      { label: "Requirements and Documents", href: "/admissions#requirements", text: "Report, photo, passport, vaccination" },
      { label: "Demo Fees and Refund", href: "/admissions#fees", text: "Key stage fee table, demo price" },
      { label: "Enrollment Forms", href: "/admissions#forms", text: "Primary and high school forms" },
      { label: "Placement and Scholarships", href: "/admissions#facts", text: "Free level check, honest guidance" },
      { label: "Inquire Now", href: "/admissions#inquire", text: "Ask our school office" },
      { label: "Book a Tour", href: "/book-tour", text: "See campus, meet teachers" },
      { label: "Campus View", href: "/campus-view", text: "Photos and directions" },
    ],
  },
  {
    label: "Student Life", href: "/student-life",
    children: [
      { label: "Playground, Garden and Sport", href: "/student-life#outdoor", text: "Fresh air, healthy, happy" },
      { label: "Achievements", href: "/student-life#achievements", text: "Proud student moments" },
      { label: "Library", href: "/library", text: "Quiet reading and research" },
      { label: "School Shop", href: "/shop", text: "Uniform and school equipment" },
      { label: "Facilities and Partnerships", href: "/facilities-partnerships", text: "Safety, attendant, helmet, insurance" },
    ],
  },
  {
    label: "News", href: "/news",
    children: [
      { label: "Latest News", href: "/news", text: "Read school articles" },
      { label: "School Story", href: "/news/school-story", text: "A love of learning" },
      { label: "Events", href: "/news/events", text: "Join us on campus" },
    ],
  },
  {
    label: "Contact", href: "/contact",
    children: [
      { label: "Contact Us", href: "/contact", text: "Phone, email and address" },
      { label: "Book a Tour", href: "/book-tour", text: "Visit SNP campus" },
      { label: "Get Directions", href: "/campus-view", text: "Prasat Bakong, Siem Reap" },
      { label: "Policy", href: "/policy", text: "School policy and website terms" },
      { label: "Privacy", href: "/privacy", text: "Student, parent and website privacy" },
    ],
  },
];

export const routes = [
  "/", "/about", "/academics", "/admissions", "/student-life", "/news",
  "/contact", "/book-tour", "/campus-view", "/shop", "/library",
  "/policy", "/privacy", "/school-calendar", "/key-stages", "/facilities-partnerships",
  "/news/academic-year-2026", "/news/computer-stem-learning-lab", "/news/reading-outreach",
  "/news/school-story", "/news/events",
] as const;
