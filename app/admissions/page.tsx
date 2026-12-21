import type { Metadata } from "next";
import Link from "next/link";
import { MailForm, MessageField, ProgramField, SelectField, TextField } from "@/components/MailForm";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading, Steps } from "@/components/Sections";
import { admissionsFacts, applicationChecklist, enrollSteps, intakeHighlights, programOptions, scheduleOptions } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Admissions | Kindergarten to Grade 12 Enrollment",
  description: "Admissions open at SNP International School Cambodia in Siem Reap. Six simple enrollment steps, free placement check, kindergarten to Grade 12, English and computer programs.",
  keywords: ["international school Cambodia admissions", "school admissions Siem Reap", "enroll kindergarten Cambodia", "Grade 1 admission", "Grade 12 enrollment", "international school enrollment"],
  alternates: { canonical: "/admissions" },
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero kicker="Admissions Open" title="Start with confidence." text="Six simple steps, from first visit to first class. We help every family." />
      <section className="intake-band" aria-label="SNP International School Cambodia admissions intake">
        <div className="intake-inner">
          <div>
            <small>International School · Cambodia</small>
            <h2>Admissions intake open</h2>
            <p>Quality education in Siem Reap since <strong>2013</strong>. Kindergarten to Grade 12, English and computer skills.</p>
          </div>
          <div className="intake-chips">
            {intakeHighlights.map((item) => <span key={item}>{item}</span>)}
          </div>
          <Link className="intake-action" href="#application">Start Application</Link>
        </div>
      </section>
      <Section id="enroll">
        <SectionHeading kicker="How to Enroll" title="Simple and clear, from first visit to first class." text="Visit, check level free, choose program and schedule, apply, confirm, start learning." />
        <Steps steps={enrollSteps} />
      </Section>
      <Section tone="ice" id="application">
        <div className="split application-split">
          <div>
            <small className="kicker">Application Form</small>
            <h2>Apply in one simple form</h2>
            <p className="lead">Tell us about your child and preferred program. Our office confirms placement, schedule and enrollment with you directly.</p>
            <div className="application-checklist">
              <strong>Please prepare</strong>
              <ul>
                {applicationChecklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>Our office will tell you any documents needed for your child program.</p>
            </div>
            <p className="lead">Prefer to talk? Call <a href={site.phoneHref}><strong>{site.phone}</strong></a>.</p>
          </div>
          <MailForm
            formType="admissions"
            title="Admissions application"
            text="Ask about admission, placement and enrollment."
            subject="Admissions application"
            submitLabel="Send Application"
            note="Online application does not confirm enrollment. Our office confirms with you directly."
          >
            <TextField label="Parent Name" name="Parent Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <TextField label="Child Age" name="Child Age" type="number" required />
            <ProgramField options={programOptions} />
            <SelectField label="Preferred Schedule" name="Preferred Schedule" options={scheduleOptions} />
            <MessageField />
          </MailForm>
        </div>
      </Section>
      <Section id="facts">
        <SectionHeading kicker="Good to Know" title="Honest information for parents." />
        <CardGrid cards={admissionsFacts} />
      </Section>
      <CtaBand />
    </>
  );
}
