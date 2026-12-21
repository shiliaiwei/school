import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

const columns = [
  { title: "About", links: [["Founder Message", "/about#founder"], ["Mission and Values", "/about#mission"], ["School Structure", "/about#structure"], ["Our Teachers", "/about#teachers"]] },
  { title: "Academics", links: [["Kindergarten", "/academics#kindergarten"], ["Primary Grades 1-6", "/academics#primary"], ["Secondary Grades 7-12", "/academics#secondary"], ["English and Computer", "/academics#english"]] },
  { title: "Admissions", links: [["How to Enroll", "/admissions#enroll"], ["Inquire Now", "/admissions#inquire"], ["Book a Tour", "/book-tour"], ["Campus View", "/campus-view"]] },
  { title: "Student Life", links: [["Playground and Sport", "/student-life#outdoor"], ["Library", "/library"], ["School Shop", "/shop"], ["News and Events", "/news"]] },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Image quality={92} src={site.logo} alt="SNP logo" width={72} height={72} />
            <div><strong>SNP</strong><span>International School</span><small>Cambodia · <span className="brand-since">SINCE 2013</span></small></div>
          </div>
          <p>Build Yourselves Before Helping Others</p>
          <p>Quality bilingual education, strong English and digital skills, discipline and confidence.</p>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.phone2Href}>{site.phone2}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.campus}</span>
          <span>{site.address}</span>
          <span>Mon - Fri 7:30 AM - 5:00 PM</span>
          <span>Sat 8:00 AM - 12:00 PM</span>
          <a className="footer-directions" href={site.directionsUrl} target="_blank" rel="noreferrer">Get Directions</a>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h4>{column.title}</h4>
            {column.links.map(([label, href]) => (
              <Link prefetch scroll={href.includes("#") ? false : true} key={label} href={href}>{label}</Link>
            ))}
          </nav>
        ))}
      </div>
      <nav className="footer-sitelinks" aria-label="SNP International School main pages">
        <Link href="/admissions">Admissions and Enrollment</Link>
        <Link href="/academics">Kindergarten to Grade 12</Link>
        <Link href="/book-tour">Book a School Tour</Link>
        <Link href="/about">About Our School</Link>
        <Link href="/campus-view">Campus View</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="footer-copy">
        <span>© 2026 SNP International School. All rights reserved.</span>
        <span>Prasat Bakong · Siem Reap · Cambodia</span>
      </div>
    </footer>
  );
}
