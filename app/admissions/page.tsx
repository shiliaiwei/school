import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { MailForm, MessageField, ProgramField, SelectField, TextField } from "@/components/MailForm";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading, Steps } from "@/components/Sections";
import { admissionsFacts, applicationChecklist, enrollSteps, intakeHighlights, programOptions, scheduleOptions } from "@/data/content";
import {
  admissionsPolicies,
  demoFees,
  enrollmentDocuments,
  enrollmentForms,
  facilities,
  partnerships,
  refundPolicy,
} from "@/data/schoolInfo";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "School Admissions Enrollment Requirements and Fees in Siem Reap", description: "Admissions at SNP International School Cambodia in Siem Reap: enrollment steps, required documents, placement checkpoint, demo fees by key stage, refund policy, primary and high school forms.", path: "/admissions", keywords: ["international school Cambodia admissions", "school enrollment requirements Siem Reap", "school fees Siem Reap"], image: "/images/campus/campus-welcome.webp" });

export default function AdmissionsPage() {
  return (
    <>
      <PageHero kicker="Admissions Open" title="Start with confidence." text="Clear enrollment, required documents, placement checkpoint and honest guidance for every family." />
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
        <SectionHeading kicker="How to Enroll" title="Simple and clear, from first visit to first class." text="Enrollment means the school and family agree the child program, year group, schedule, documents and fee plan before the child starts." />
        <Steps steps={enrollSteps} />
      </Section>

      <Section tone="ice" id="requirements">
        <SectionHeading
          kicker="Enrollment Requirements"
          title="Documents ready, enrollment faster."
          text="Bring clear copies. The office checks originals when needed and explains any document for your child program."
        />
        <div className="info-grid">
          {enrollmentDocuments.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="policy-actions">
          <Link href="/school-privacy">Read School Privacy</Link>
          <Link href="/key-stages">View Key Stages</Link>
        </div>
      </Section>

      <Section id="policies">
        <SectionHeading
          kicker="Admissions Policy"
          title="Standard, safe and clear for parents."
          text="Short policy guidance for enrollment, academic background, attendance, pickup, health, returning students and refund."
        />
        <div className="info-grid">
          {admissionsPolicies.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ice" id="fees">
        <SectionHeading
          kicker="Demo Fee Table"
          title="International school fee structure, by key stage."
          text="Demo prices only for design and planning. They are not a real offer. Ask the school office for current approved fees."
        />
        <div className="demo-banner">
          <strong>Demo price</strong>
          <span>Registration, annual enrollment, half day tuition, full day tuition and consumables are examples in USD per academic year.</span>
        </div>
        <div className="info-table-wrap">
          <table className="info-table fee-table">
            <thead>
              <tr>
                <th>Key Stage</th>
                <th>Year Group</th>
                <th>Registration Fee</th>
                <th>Annual Enrollment Fee</th>
                <th>Half Day Tuition</th>
                <th>Full Day Tuition</th>
                <th>Consumables</th>
              </tr>
            </thead>
            <tbody>
              {demoFees.map((fee) => (
                <tr key={`${fee.stage}-${fee.years}`}>
                  <td data-label="Key Stage"><strong>{fee.stage}</strong></td>
                  <td data-label="Year Group">{fee.years}</td>
                  <td data-label="Registration Fee">{fee.registration}</td>
                  <td data-label="Annual Enrollment Fee">{fee.enrollment}</td>
                  <td data-label="Half Day Tuition">{fee.halfDay}</td>
                  <td data-label="Full Day Tuition"><strong>{fee.fullDay}</strong></td>
                  <td data-label="Consumables">{fee.consumables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Note: One-year enrollment information collected by SNP includes uniform and textbooks. Scholarship, sibling,
          payment plan and returning-student terms are confirmed by the office.
        </p>
        <div className="info-grid refund-grid">
          {refundPolicy.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="forms">
        <SectionHeading
          kicker="Enrollment Forms"
          title="Different form, right age."
          text="Primary and high school enrollment need different information. PDF forms are planned for download and office submission."
        />
        <div className="info-grid">
          {enrollmentForms.map((form) => (
            <article className="info-card form-card" key={form.title}>
              <small>{form.years}</small>
              <h3>{form.title}</h3>
              <p>{form.text}</p>
              <ul>
                {form.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <span className="future-pdf">PDF form coming soon</span>
            </article>
          ))}
        </div>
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

      <Section id="partnerships">
        <SectionHeading
          kicker="Partnership and Facilities"
          title="Family, school and community together."
          text="Safe facilities, attendant support, helmet road safety, demo insurance option and partnership for student success."
        />
        <div className="info-grid">
          {partnerships.slice(0, 3).map((item) => (
            <article className="info-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
          {facilities.slice(6).map((item) => (
            <article className="info-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
        <div className="policy-actions">
          <Link href="/facilities-partnerships">Facilities and Partnerships</Link>
          <Link href="/school-calendar">Academic Calendar</Link>
        </div>
      </Section>

      <Section tone="ice" id="facts">
        <SectionHeading kicker="Good to Know" title="Honest information for parents." />
        <CardGrid cards={admissionsFacts} />
      </Section>
      <CtaBand />
    </>
  );
}
