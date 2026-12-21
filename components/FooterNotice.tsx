"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function FooterNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("snp-notice-center-closed") === "1") return;
    const welcome = document.querySelector(".welcome");
    if (!welcome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(welcome);
    return () => observer.disconnect();
  }, []);

  if (!open) return null;

  const close = () => {
    sessionStorage.setItem("snp-notice-center-closed", "1");
    setOpen(false);
  };

  return (
    <div className="notice-overlay" role="presentation" onClick={close}>
      <aside
        className="footer-notice-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Website notice"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="footer-notice-head">
          <span>Notice</span>
          <button type="button" onClick={close} aria-label="Close notice">×</button>
        </div>
        <p>This is a developer learning project, not an official school website, and for more information or to negotiate, please contact the developer.</p>
        <a className="notice-contact" href={`mailto:${site.infoEmail}`}>
          <strong>Contact the developer</strong>
          <span>{site.infoEmail}</span>
        </a>
      </aside>
    </div>
  );
}
