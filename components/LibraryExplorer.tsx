"use client";

import { useState } from "react";
import { libraryActivities } from "@/data/content";

export function LibraryExplorer() {
  const [active, setActive] = useState<(typeof libraryActivities)[number]>(libraryActivities[0]);
  return (
    <div className="library-explorer">
      <div className="library-tabs" role="tablist" aria-label="Library activities">
        {libraryActivities.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={active.id === item.id}
            className={active.id === item.id ? "on" : undefined} onClick={() => setActive(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <article className="library-panel" key={active.id}>
        <small>{active.label}</small>
        <h3>{active.title}</h3>
        <p>{active.text}</p>
        <div className="library-points">
          {active.points.map((point) => <span key={point}>{point}</span>)}
        </div>
      </article>
    </div>
  );
}
