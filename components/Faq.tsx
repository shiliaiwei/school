import Link from "next/link";

export const schoolFaqs = [
  {
    question: "Where is SNP International School in Siem Reap?",
    answer:
      "SNP International School is at Kouk Thnout Village, Kandaek Commune, Prasat Bakong District, Siem Reap, Cambodia.",
  },
  {
    question: "What grades does SNP International School offer?",
    answer:
      "SNP offers kindergarten, primary school Grades 1 to 6, secondary school Grades 7 to 12, English programs and computer skills.",
  },
  {
    question: "Does SNP offer English and computer classes?",
    answer:
      "Yes. SNP offers Children English, General English levels A1 to C1, Khmer learning and computer skills including typing, Office, coding basics and online safety.",
  },
  {
    question: "How can parents enroll a child at SNP?",
    answer:
      "Parents can inquire, visit the campus, take a free placement check, choose a program and schedule, complete the application, then confirm enrollment with the school office.",
  },
  {
    question: "How can I book a school tour in Siem Reap?",
    answer:
      "Use the Book a Tour page or call the school office. Parents can walk the campus, meet teachers and ask about admissions and programs.",
  },
] as const;

export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: schoolFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="section section-white" aria-label="SNP International School questions">
      <div className="container">
        <div className="section-heading">
          <small>Parents Ask</small>
          <h2>SNP International School Siem Reap questions</h2>
          <p>Clear answers for parents choosing a school in Siem Reap, Cambodia.</p>
        </div>
        <div className="faq-list">
          {schoolFaqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <nav className="seo-internal-links" aria-label="Explore SNP International School">
          <Link href="/academics">Kindergarten to Grade 12</Link>
          <Link href="/admissions">Admissions and enrollment</Link>
          <Link href="/book-tour">Book a campus tour</Link>
          <Link href="/campus-view">Campus in Prasat Bakong</Link>
          <Link href="/contact">Contact the school office</Link>
        </nav>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </div>
    </section>
  );
}
