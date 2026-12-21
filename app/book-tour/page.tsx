import type { Metadata } from "next";
import { MailForm, ProgramField, TextField } from "@/components/MailForm";
import { CtaBand, Facts, PageHero, Section, SectionHeading, Steps } from "@/components/Sections";
import { programOptions, tourSteps } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Book a Tour" };

export default function BookTourPage() {
  return (
    <>
      <PageHero
        kicker="Book a Tour"
        title="See SNP with your own eyes."
        text="Walk our campus, meet teachers, ask anything. Parents welcome."
        image="/images/book-tour/book-tour-welcome.webp"
        alt="Book a Tour"
      />
      <Section>
        <div className="split">
          <div>
            <small className="kicker">Admissions Open</small>
            <h2>Plan your visit</h2>
            <p className="lead">Choose a day, tell us your child age and program. Our office confirms your tour time.</p>
            <Facts items={["Trapeang Tim Campus", "Prasat Bakong, Siem Reap", "Free level check"]} />
            <p className="lead">Prefer to call? <a href={site.phoneHref}><strong>{site.phone}</strong></a></p>
          </div>
          <MailForm formType="book-tour" title="Book your tour" text="Tell us your preferred day. Our office confirms with you." subject="Book a Tour" submitLabel="Book a Tour" note="This opens your email app. Our office confirms the time with you.">
            <TextField label="Parent Name" name="Parent Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <TextField label="Child Age" name="Child Age" type="number" />
            <ProgramField options={programOptions} />
            <TextField label="Preferred Date" name="Preferred Date" type="date" />
          </MailForm>
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading kicker="On Your Tour" title="Three simple things." />
        <Steps steps={tourSteps} />
      </Section>
      <CtaBand />
    </>
  );
}
