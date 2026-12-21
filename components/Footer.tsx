import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { FooterNotice } from "@/components/FooterNotice";

// Short, easy footer labels only (owner rule). Full names stay in page titles.
const columns = [
  { title: "About", links: [["Founder", "/about#founder"], ["Mission", "/about#mission"], ["Structure", "/about#structure"], ["Teachers", "/about#teachers"], ["Policy", "/policy"], ["Privacy", "/privacy"]] },
  { title: "Academics", links: [["Kindergarten", "/academics#kindergarten"], ["Primary 1-6", "/academics#primary"], ["Secondary 7-12", "/academics#secondary"], ["English + Computer", "/academics#english"], ["Key Stages", "/key-stages"], ["Calendar", "/school-calendar"]] },
  { title: "Admissions", links: [["Enroll", "/admissions#enroll"], ["Documents", "/admissions#requirements"], ["Fees", "/admissions#fees"], ["Forms", "/admissions#forms"], ["Tour", "/book-tour"], ["Campus", "/campus-view"]] },
  { title: "Student Life", links: [["Playground", "/student-life#outdoor"], ["Library", "/library"], ["Shop", "/shop"], ["News", "/news"], ["Facilities", "/facilities-partnerships"]] },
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
          <p>English, digital skills, discipline, confidence.</p>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.phone2Href}>{site.phone2}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.campus}</span>
          <span>Kouk Thnout Village, Prasat Bakong, Siem Reap, Cambodia.</span>
          <span>Mon-Fri 7:30 AM-5:00 PM</span>
          <span>Sat 8:00 AM-12:00 PM</span>
          <a className="footer-directions" href={site.directionsUrl} target="_blank" rel="noreferrer">Directions</a>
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
      <div className="footer-copy">
        <span>© 2026 SNP International School</span>
        <span><Link href="/policy">Policy</Link> · <Link href="/privacy">Privacy</Link> · <a href={`mailto:${site.email}`}>Contact</a></span>
        <span>Prasat Bakong · Siem Reap · Cambodia</span>
      </div>
      <FooterNotice />
    </footer>
  );
}
