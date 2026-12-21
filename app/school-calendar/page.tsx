import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { academicCalendar } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Academic Calendar Full Year in Siem Reap",
  description: "Demo full-year academic calendar for SNP International School Siem Reap: terms, learning focus, cultural day, assessment, open day, graduation and re-enrollment.",
  path: "/school-calendar",
  keywords: ["school calendar Siem Reap", "academic calendar Cambodia", "international school term dates"],
  image: "/images/news/news-academic-year.webp",
});

export default function SchoolCalendarPage() {
  return (
    <>
      <PageHero
        kicker="Academic Calendar"
        title="One school year, clear for every family."
        text="Demo full-year calendar. The school office confirms official term dates, public holidays and events."
        image="/images/news/news-academic-year.webp"
        alt="SNP academic year opening"
      />
      <Section>
        <SectionHeading
          kicker="Demo Calendar"
          title="August to July, term by term."
          text="Learning focus, checkpoint, culture, sport, assessment and family events across the full year."
        />
        <div className="demo-banner">
          <strong>Demo calendar</strong>
          <span>Dates are a planning example only. Official dates are confirmed by the school office and education calendar.</span>
        </div>
        <div className="calendar-grid">
          {academicCalendar.map((item, index) => (
            <article className="calendar-card" key={item.month}>
              <div className="calendar-card-top">
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>{item.term}</span>
              </div>
              <h3>{item.month}</h3>
              <p>{item.focus}</p>
              <small>{item.events}</small>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading
          kicker="Family Planning"
          title="Checkpoint, report, re-enrollment."
          text="Parents receive progress updates during the year and re-enrollment information before the next academic year."
        />
        <div className="info-grid">
          <article className="info-card"><h3>Placement Checkpoint</h3><p>New and returning students check level before class placement.</p></article>
          <article className="info-card"><h3>Progress Reports</h3><p>Teachers share learning, behaviour, attendance and next goals with families.</p></article>
          <article className="info-card"><h3>Re-enrollment</h3><p>Returning families confirm year group, schedule, contacts, transport and fee plan.</p></article>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
