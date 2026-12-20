"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, quickLinks, routes, site } from "@/data/site";
import { QuickIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 140) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prefetch every page when the browser is idle, so a menu tap is instant.
  useEffect(() => {
    const prefetchAll = () => {
      for (const route of routes) {
        if (route !== pathname) router.prefetch(route);
      }
    };
    const idle = window.requestIdleCallback?.(prefetchAll, { timeout: 1500 });
    const timer = idle === undefined ? window.setTimeout(prefetchAll, 300) : undefined;
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [pathname, router]);

  // New page starts at the top instantly: no slide, no bottom-to-top scroll.
  useEffect(() => {
    setHidden(false);
    lastY.current = 0;
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  const warm = (href: string) => () => router.prefetch(href);
  const left = quickLinks.filter((link) => link.side === "left");
  const right = quickLinks.filter((link) => link.side === "right");

  return (
    <header className={hidden ? "site-header header-hidden" : "site-header"}>
      <div className="header-top">
        <div className="quick-links">
          {left.map((link) => (
            <Link key={link.label} href={link.href} prefetch scroll aria-label={link.ariaLabel} onPointerEnter={warm(link.href)} onTouchStart={warm(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <Link className="brand" href="/" prefetch scroll aria-label="SNP International School home" onPointerEnter={warm("/")} onTouchStart={warm("/")}>
          <Image quality={92} src={site.logo} alt="SNP logo" width={54} height={54} priority />
          <span className="brand-text">
            <strong>SNP</strong>
            <span>International School</span>
            <small>Cambodia · Since 2013</small>
          </span>
        </Link>

        <div className="quick-links quick-links-right">
          {right.map((link) => (
            <Link key={link.label} href={link.href} prefetch scroll aria-label={link.ariaLabel} onPointerEnter={warm(link.href)} onTouchStart={warm(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <div className="main-nav-inner">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch
              scroll
              onPointerEnter={warm(link.href)}
              onTouchStart={warm(link.href)}
              onFocus={warm(link.href)}
              aria-current={pathname === link.href ? "page" : undefined}
              className={pathname === link.href ? "active" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
