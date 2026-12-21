import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Card } from "@/data/content";

export function PageHero({ kicker, title, text, image, alt }: { kicker: string; title: string; text: string; image?: string; alt?: string }) {
  return (
    <section className="page-hero">
      {image ? <Image quality={92} src={image} alt={alt ?? ""} fill priority sizes="100vw" /> : null}
      <div className="page-hero-inner">
        <small>{kicker}</small>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

export function Section({ tone = "white", id, children }: { tone?: "white" | "ice" | "plain"; id?: string; children: ReactNode }) {
  return <section id={id} className={`section section-${tone}`}><div className="container">{children}</div></section>;
}

export function SectionHeading({ kicker, title, text }: { kicker?: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      {kicker ? <small>{kicker}</small> : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function CardGrid({ cards, imageCards = false }: { cards: Card[]; imageCards?: boolean }) {
  return (
    <div className="card-grid">
      {cards.map((card) => (
        <article className={imageCards ? "card card-image" : "card"} key={`${card.kicker}-${card.title}`}>
          {card.image ? (
            <div className="card-media"><Image quality={92} src={card.image} alt={card.alt ?? card.title} fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
          ) : null}
          <div className="card-body">
            <small>{card.kicker}</small>
            <h3>{card.title}</h3>
            {card.text ? <p>{card.text}</p> : null}
            {card.points ? <ul>{card.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <div className="card-grid">
      {steps.map((step, index) => (
        <article className="card step-card" key={step.title}>
          <strong>{String(index + 1).padStart(2, "0")}</strong>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>
      ))}
    </div>
  );
}

export function Timeline({ items }: { items: { date: string; title: string; text: string }[] }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article key={`${item.date}-${item.title}`}>
          <time>{item.date}</time>
          <div><h3>{item.title}</h3><p>{item.text}</p></div>
        </article>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band" aria-label="Visit SNP">
      <Link prefetch scroll href="/book-tour">Book a Tour</Link>
      <Link prefetch scroll href="/admissions">Inquire Now</Link>
      <Link prefetch scroll href="/contact">Contact Us</Link>
    </section>
  );
}

export function Facts({ items }: { items: string[] }) {
  return <div className="facts">{items.map((item) => <span key={item}>{item}</span>)}</div>;
}
