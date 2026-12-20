import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CardGrid, CtaBand, Section, SectionHeading } from "@/components/Sections";
import { WelcomeCta } from "@/components/WelcomeCta";
import { programs } from "@/data/content";
import { site } from "@/data/site";

const uniformItems = [
  ["Uniform", "Green blazer, white shirt, tie"],
  ["Backpack", "Ready for every school day"],
  ["Books", "Learning in hand"],
  ["Shoes", "Neat black school shoes"],
] as const;

const qualityPoints = [
  ["Strong Learning", "English and Khmer, step by step."],
  ["Caring Teachers", "Every child known. Every child guided."],
  ["Safe Campus", "A calm place to learn and grow."],
] as const;

const whyChoose = [
  ["Confidence", "Children speak, read and lead with confidence."],
  ["Character", "Respect, kindness and good habits every day."],
  ["Bright Future", "Strong skills for school, work and life."],
  ["Parent Trust", "Clear communication. Parents are partners."],
] as const;

const stats = [
  ["2013", "Established since"],
  ["English", "+ Khmer learning"],
  ["Ages 6+", "Children to adults"],
  ["Safe", "Caring community"],
] as const;

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      <section className="quality" aria-label="Quality education">
        <div className="quality-inner">
          <small className="kicker">Our Principal Goal</small>
          <h2>Quality education for every child.</h2>
          <p className="quality-lead">Simple. Strong. Trusted since 2013.</p>
          <div className="quality-grid">
            {qualityPoints.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose" aria-label="Why choose SNP">
        <div className="why-inner">
          <div className="why-copy">
            <small className="kicker">Why Choose SNP</small>
            <h2>Confidence for parents. Growth for children.</h2>
            <p>Parents choose SNP for safe learning, caring teachers and a bright future.</p>
            <Link prefetch scroll className="button button-green" href="/book-tour">Book a Tour</Link>
          </div>
          <div className="why-grid">
            {whyChoose.map(([title, text]) => (
              <article key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="uniform">
        <div className="uniform-grid">
          <div>
            <small className="kicker">SNP Uniform</small>
            <h2>Proud to wear SNP</h2>
            <p>Clean, smart and ready to learn. Our uniform helps every child feel confident, equal and part of one school family.</p>
            <div className="uniform-items">
              {uniformItems.map(([title, text]) => (
                <div key={title}>{title}<span>{text}</span></div>
              ))}
            </div>
            <Link className="button button-green" href="/shop#uniform3d">View Uniform in Shop</Link>
          </div>
          <figure>
            <Image quality={92} src="/images/home/home-uniform.webp" alt="SNP boy and girl in school uniform with backpacks and books" width={1400} height={1050} sizes="(max-width: 900px) 100vw, 55vw" priority />
            <figcaption>Boys and Girls <span>One school. One pride.</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="welcome">
        <div className="welcome-grid">
          <div>
            <small className="kicker">Since 2013 · Cambodia</small>
            <h2>Welcome to SNP</h2>
            <p className="lead">A safe, caring school where children love learning, grow in confidence, and build a bright future.</p>
            <WelcomeCta />
          </div>
          <div className="welcome-photo">
            <Image quality={92} src="/images/home/home-welcome.webp" alt="Welcome to SNP" width={2048} height={1536} sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="trust-badge">
              <Image quality={92} src={site.logo} alt="SNP logo" width={48} height={48} />
              <div><strong>SNP International School</strong><span>Trusted by parents</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="SNP facts">
        <div className="stats-grid">
          {stats.map(([value, label]) => (
            <div key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <Section>
        <SectionHeading
          kicker="Learning is the secret of our life"
          title="Simple, strong learning for every child."
          text="Safe campus, caring teachers, happy students."
        />
        <CardGrid cards={programs} imageCards />
      </Section>

      <section className="visit-band">
        <div className="visit-grid">
          <div>
            <small>Admissions Open</small>
            <h2>Visit our campus. Meet our teachers. See your child grow.</h2>
            <p>{site.address} · {site.phone} · {site.email}</p>
          </div>
          <Link prefetch scroll className="button button-green" href="/book-tour">Book a Tour</Link>
        </div>
      </section>

      <Section tone="ice">
        <div className="split">
          <div className="split-image">
            <Image quality={92} src="/images/home/home-learning-together.webp" alt="SNP students learning together" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <small className="kicker">Learning together</small>
            <h2>Safe campus. Caring teachers.</h2>
            <p className="lead">Embrace, Encourage, Empower at {site.campus} in Prasat Bakong, Siem Reap.</p>
            <p>
              <a className="button button-outline" href={site.directionsUrl} target="_blank" rel="noreferrer">Get Directions</a>{" "}
              <Link prefetch scroll className="button button-green" href="/contact">Get in Touch</Link>
            </p>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
