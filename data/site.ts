export const site = {
  name: "SNP International School",
  shortName: "SNP",
  tagline: "International School",
  locationLine: "Cambodia · Since 2013",
  description: "SNP International School Cambodia. Safe, caring, premium learning. Book a tour.",
  url: "https://snpis.eu.cc",
  logo: "/images/brand/snp-logo.webp",
  phone: "+855 (0) 88 22 99 472",
  phoneHref: "tel:+855882299472",
  phone2: "+855 (0) 93 466 578",
  phone2Href: "tel:+85593466578",
  email: "snpisdirector@gmail.com",
  address: "Kouk Thnout Village, Kandaek Commune, Prasat Bakong District, Siem Reap, Cambodia.",
  campus: "SNP Trapeang Tim Campus",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=SNP+International+School+Prasat+Bakong+Siem+Reap",
} as const;

export const quickLinks = [
  { label: "Inquire", ariaLabel: "Inquire Now", href: "/contact", icon: "question", side: "left" },
  { label: "Application", ariaLabel: "Application Form", href: "/admissions", icon: "form", side: "left" },
  { label: "Reenrol", ariaLabel: "Reenrolment Form", href: "/admissions", icon: "check", side: "left", hideOnPhone: true },
  { label: "Admissions", ariaLabel: "Admissions", href: "/admissions", icon: "school", side: "right" },
  { label: "Tour", ariaLabel: "Book a Tour", href: "/book-tour", icon: "calendar", side: "right" },
  { label: "Campus", ariaLabel: "Campus View", href: "/campus-view", icon: "pin", side: "right", hideOnPhone: true },
] as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Student Life", href: "/student-life" },
  { label: "News", href: "/news" },
  { label: "Shop", href: "/shop" },
  { label: "Library", href: "/library" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const routes = [
  "/", "/about", "/academics", "/admissions", "/student-life", "/news",
  "/contact", "/book-tour", "/campus-view", "/shop", "/library",
] as const;
