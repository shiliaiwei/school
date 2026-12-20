import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

const columns = [
  { title: "About Us", links: [["Welcome", "/about"], ["Our Learning", "/academics"], ["Campus", "/campus-view"]] },
  { title: "Academics", links: [["Children Program", "/academics"], ["General English", "/academics"], ["Computer Skills", "/academics"]] },
  { title: "Admissions", links: [["Inquire Now", "/admissions"], ["Application Form", "/admissions"], ["Book a Tour", "/book-tour"]] },
  { title: "School Life", links: [["Student Life", "/student-life"], ["Shop", "/shop"], ["Library", "/library"]] },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Image quality={92} src={site.logo} alt="SNP logo" width={64} height={64} />
          <p>SNP International School Cambodia.<br />Safe, caring, premium learning since 2013.</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h4>{column.title}</h4>
            {column.links.map(([label, href]) => (
              <Link prefetch scroll key={label} href={href}>{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-copy">© 2026 SNP INTERNATIONAL SCHOOL. ALL RIGHTS RESERVED.</div>
    </footer>
  );
}
