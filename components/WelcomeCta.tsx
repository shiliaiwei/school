"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CalendarIcon } from "./Icons";

type Particle = { x: number; y: number; vx: number; vy: number; r: number; a: number; tw: number };

export function WelcomeCta() {
  const boxRef = useRef<HTMLAnchorElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let mouse: { x: number; y: number } | null = null;
    let particles: Particle[] = [];
    let frameId = 0;

    const resize = () => {
      const rect = box.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: 64 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 2.4,
        a: 0.35 + Math.random() * 0.65,
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const drawStar = (particle: Particle) => {
      const alpha = particle.a * (0.65 + 0.35 * Math.sin(particle.tw));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#93c5fd";
      ctx.shadowColor = "#3b82f6";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(particle.x, particle.y - particle.r * 2.2);
      ctx.quadraticCurveTo(particle.x, particle.y, particle.x + particle.r * 2.2, particle.y);
      ctx.quadraticCurveTo(particle.x, particle.y, particle.x, particle.y + particle.r * 2.2);
      ctx.quadraticCurveTo(particle.x, particle.y, particle.x - particle.r * 2.2, particle.y);
      ctx.quadraticCurveTo(particle.x, particle.y, particle.x, particle.y - particle.r * 2.2);
      ctx.fill();
      ctx.restore();
    };

    const frame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.tw += 0.04;
        if (mouse) {
          const dx = mouse.x - particle.x;
          const dy = mouse.y - particle.y;
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.min(0.22, 26 / (distance + 24));
          particle.vx += (dx / distance) * pull * 0.16;
          particle.vy += (dy / distance) * pull * 0.16;
        }
        particle.vx *= 0.94;
        particle.vy *= 0.94;
        particle.x += particle.vx + (reduced ? 0 : Math.sin(particle.tw) * 0.12);
        particle.y += particle.vy + (reduced ? 0 : Math.cos(particle.tw * 0.8) * 0.1);
        if (particle.x < 2) particle.x = width - 2;
        if (particle.x > width - 2) particle.x = 2;
        if (particle.y < 2) particle.y = height - 2;
        if (particle.y > height - 2) particle.y = 2;
        drawStar(particle);
      }
      if (!reduced) frameId = window.requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      const rect = box.getBoundingClientRect();
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      box.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      box.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    };
    const onLeave = () => {
      mouse = null;
      box.style.setProperty("--mx", "72%");
      box.style.setProperty("--my", "42%");
      box.classList.remove("pressed");
    };
    const onDown = () => box.classList.add("pressed");
    const onUp = () => box.classList.remove("pressed");

    resize();
    frame();
    window.addEventListener("resize", resize);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointerup", onUp);
    box.addEventListener("pointercancel", onUp);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointerup", onUp);
      box.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div className="welcome-actions">
      <Link prefetch scroll ref={boxRef} className="tour-cta" href="/book-tour">
        <canvas ref={canvasRef} aria-hidden="true" />
        <span className="tour-cta-icon"><CalendarIcon /></span>
        <span className="tour-cta-text">
          <small>Admissions Open</small>
          <strong>Book a Tour</strong>
          <span>See campus · Meet teachers</span>
        </span>
      </Link>
      <Link prefetch scroll className="explore-card" href="/academics">
        <small>Children to Adults</small>
        <strong>Explore Programs</strong>
        <span>Children Program · Ages 6 to 12</span>
        <span>General English · Age 14+</span>
        <span>Computer Skills · Age 10+</span>
      </Link>
      <p className="welcome-proof">English + Khmer&nbsp;&nbsp;·&nbsp;&nbsp;Safe Campus&nbsp;&nbsp;·&nbsp;&nbsp;Since 2013</p>
    </div>
  );
}
