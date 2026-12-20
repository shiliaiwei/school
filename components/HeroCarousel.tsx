"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { heroImage1 } from "@/data/heroImage1";
import { heroImage2 } from "@/data/heroImage2";
import { heroImage3 } from "@/data/heroImage3";
const slides = [
  { src: heroImage1, alt: "SNP group students activities on campus lawn football reading and music" },
  { src: heroImage2, alt: "SNP group students garden science and art activities" },
  { src: heroImage3, alt: "SNP group students classroom learning activity" },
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
          <Image unoptimized src={slide.src} alt={slide.alt} fill priority={slideIndex === 0} sizes="100vw" />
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
