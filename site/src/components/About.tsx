"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/** Statement whose words fill in as you scroll past it. */
export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("lit", i < lit));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="about-grid">
      <p ref={ref} className="about-text">
        {site.about.statement.split(" ").map((w, i) => (
          <span className="w" key={i}>{w} </span>
        ))}
      </p>
      <div className="focus">
        <h3 className="focus-title" data-reveal>{site.about.focusTitle}</h3>
        <ol className="focus-list">
          {site.about.focus.map((f, i) => (
            <li key={f} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <p>{f}</p>
            </li>
          ))}
        </ol>
      </div>
      {site.about.stats.length > 0 && (
        <dl className="stats">
          {site.about.stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
