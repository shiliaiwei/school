import type { Metadata } from "next";
import { MailForm, MessageField, ProgramField, TextField } from "@/components/MailForm";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading, Steps } from "@/components/Sections";
import { admissionsFacts, enrollSteps, programOptions } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Admissions | Kindergarten to Grade 12 Enrollment",
  description: "Admissions at SNP International School Siem Reap. Free placement check, kindergarten to Grade 12, English and computer programs. Book a campus tour.",
  keywords: ["school admissions Siem Reap", "enroll kindergarten Cambodia", "Grade 1 admission", "international school enrollment"],
  alternates: { canonical: "/admissions" },
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero kicker="Admissions Open" title="Start in three simple steps." text="Visit, check level free, choose schedule. We help every family." />
      <Section id="enroll">
        <SectionHeading kicker="How to Enroll" title="Simple and clear, from first visit to first class." />
        <Steps steps={enrollSteps} />
      </Section>
      <Section tone="ice" id="facts">
        <SectionHeading kicker="Good to Know" title="Honest information for parents." />
        <CardGrid cards={admissionsFacts} />
      </Section>
      <Section id="inquire">
        <div className="split">
          <div>
            <small className="kicker">Inquire Now</small>
            <h2>Ask about admissions</h2>
            <p className="lead">Send this form and your email app opens to our school office. Or call <a href={site.phoneHref}>{site.phone}</a>.</p>
          </div>
          <MailForm title="Admissions inquiry" text="Ask about programs, placement and enrollment." subject="Admissions inquiry" submitLabel="Send Inquiry" note="Online inquiry does not confirm enrollment. Our office confirms with you directly.">
            <TextField label="Parent Name" name="Parent Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <ProgramField options={programOptions} />
            <MessageField />
          </MailForm>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
