"use client";

import { useState } from "react";
import { site } from "@/content/site";
import Cover from "./Cover";
import Arrow from "./Arrow";

export default function Services() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="svc">
      {site.services.map((s, i) => {
        const isOpen = open === i;
        return (
          <li key={s.title} className={`svc-row ${isOpen ? "open" : ""}`} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
            <button
              className="svc-head"
              aria-expanded={isOpen}
              aria-controls={`svc-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <span className="svc-ic" aria-hidden>
                <Arrow />
              </span>
            </button>
            <div className="svc-body" id={`svc-${i}`} role="region">
              <div className="svc-body-in">
                <div className="svc-text">
                  <p>{s.text}</p>
                  <ul className="tags tags--dark">
                    {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
                <div className="svc-prev" aria-hidden>
                  <Cover cover={s.cover} title={s.title} subtitle={s.title} />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
