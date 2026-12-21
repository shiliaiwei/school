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
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const lastY = useRef(0);
  const lastToggle = useRef(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        const now = performance.now();
        // Hysteresis: never toggle back and forth during the header
        // animation. That feedback loop was the scroll glitch.
        if (now - lastToggle.current > 350) {
          if (y < 140) { setHidden(false); lastToggle.current = now; }
          else if (delta > 12) { setHidden(true); lastToggle.current = now; }
          else if (delta < -12) { setHidden(false); lastToggle.current = now; }
        }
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
    setOpenMenu(null);
    setHidden(false);
    lastY.current = 0;
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  const warm = (href: string) => () => router.prefetch(href);

  return (
    <header className={hidden ? "site-header header-hidden" : "site-header"}>
      <div className="header-top">
        <div className="quick-links quick-links-left">
          {quickLinks.filter((link) => link.side === "left").map((link) => (
            <Link key={link.label} href={link.href} prefetch scroll aria-label={link.ariaLabel} onPointerEnter={warm(link.href)} onTouchStart={warm(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <Link className="brand" href="/" prefetch scroll aria-label="SNP International School home" onPointerEnter={warm("/")} onTouchStart={warm("/")}>
          <Image quality={92} src={site.logo} alt="SNP International School logo" width={54} height={54} priority />
          <span className="brand-text">
            <strong>SNP</strong>
            <span className="brand-line2">International School</span>
            <small><span>Cambodia · </span><b className="brand-since">SINCE 2013</b></small>
          </span>
        </Link>

        <div className="quick-links quick-links-right">
          {quickLinks.filter((link) => link.side === "right").map((link) => (
            <Link key={link.label} href={link.href} prefetch scroll aria-label={link.ariaLabel} onPointerEnter={warm(link.href)} onTouchStart={warm(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation" onMouseLeave={() => setOpenMenu(null)}>
        <div className="main-nav-inner">
          {navLinks.map((link) => {
            const active = pathname === link.href || link.children?.some((child) => child.href.split("#")[0] === pathname && pathname !== "/");
            const open = openMenu === link.label;
            return (
              <div
                key={link.label}
                className={open ? "nav-item open" : "nav-item"}
                onMouseEnter={() => setOpenMenu(link.children ? link.label : null)}
              >
                <span className="nav-title">
                  <Link
                    href={link.href}
                    prefetch
                    scroll
                    onPointerEnter={warm(link.href)}
                    onTouchStart={warm(link.href)}
                    onFocus={() => { warm(link.href)(); setOpenMenu(link.children ? link.label : null); }}
                    onClick={() => setOpenMenu(null)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={active ? "active" : undefined}
                  >
                    {link.label}
                  </Link>
                  {link.children ? (
                    <button
                      type="button"
                      className="nav-caret"
                      aria-label={`${link.label} menu`}
                      aria-expanded={open}
                      onClick={() => setOpenMenu(open ? null : link.label)}
                    >
                      <span aria-hidden="true">▾</span>
                    </button>
                  ) : null}
                </span>
                {link.children ? (
                  <div className="nav-dropdown" role="menu" aria-label={`${link.label} submenu`}>
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        prefetch
                        scroll={child.href.includes("#") ? false : true}
                        role="menuitem"
                        onPointerEnter={warm(child.href.split("#")[0])}
                        onFocus={warm(child.href.split("#")[0])}
                        onClick={() => setOpenMenu(null)}
                      >
                        <strong>{child.label}</strong>
                        <small>{child.text}</small>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
