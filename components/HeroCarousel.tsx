"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const slides = [
  { src: "/images/home/cover-walk-school.webp", alt: "SNP International School Siem Reap uniform students walking to school" },
  { src: "/images/home/home-hero-student-life.webp", alt: "SNP International School students in garden science and art activities" },
  { src: "/images/home/home-hero-classroom.webp", alt: "SNP International School students learning in the classroom" },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const go = useCallback((next: number) => setIndex((next + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" aria-label="SNP campus photos">
      {slides.map((slide, slideIndex) => (
        <div className={slideIndex === index ? "hero-slide on" : "hero-slide"} key={slide.alt} aria-hidden={slideIndex !== index}>
          <Image quality={90} src={slide.src} alt={slide.alt} fill priority={slideIndex === 0} fetchPriority={slideIndex === 0 ? "high" : "auto"} loading={slideIndex === 0 ? "eager" : "lazy"} sizes="100vw" />
        </div>
      ))}
      <button type="button" className="hero-arrow hero-arrow-left" aria-label="Previous photo" onClick={() => go(index - 1)}>‹</button>
      <button type="button" className="hero-arrow hero-arrow-right" aria-label="Next photo" onClick={() => go(index + 1)}>›</button>
      <div className="hero-dots">
        {slides.map((slide, slideIndex) => (
          <button key={slide.alt} type="button" aria-label={`Photo ${slideIndex + 1}`} className={slideIndex === index ? "on" : undefined} onClick={() => go(slideIndex)} />
        ))}
      </div>
    </section>
  );
}
