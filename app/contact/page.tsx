import { pageMetadata } from "@/lib/seo";
import { MailForm, MessageField, TextField } from "@/components/MailForm";
import { CtaBand, PageHero, Section } from "@/components/Sections";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "Contact Our School in Siem Reap, Cambodia", description: "Contact SNP International School in Prasat Bakong, Siem Reap, Cambodia. Phone, email, address, opening hours and admissions help.", path: "/contact", keywords: ["school contact Siem Reap", "SNP school phone"], image: "/images/campus/campus-welcome.webp" });

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact Us" title="We are here to help." text="Admissions, programs and campus visits. We respond within 24 hours." />
      <Section>
        <div className="split">
          <div>
            <small className="kicker">Get in Touch</small>
            <h2>Talk with our team</h2>
            <p className="big-contact">
              <a href={site.phoneHref}>{site.phone}</a><br />
              <a href={site.phone2Href}>{site.phone2}</a><br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <div className="contact-lines">
              <span>{site.address}</span>
              <span>Mon - Fri 7:30 AM - 5:00 PM</span>
              <span>Sat 8:00 AM - 12:00 PM</span>
            </div>
          </div>
          <MailForm formType="contact" title="Send a message" text="Simple and clear. Our office replies within 24 hours." subject="Website message" submitLabel="Send Message" note="This opens your email app to our school office.">
            <TextField label="Your Name" name="Your Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <MessageField />
          </MailForm>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
