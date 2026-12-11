"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Cover from "./Cover";

/** Experience list with an image preview that follows the cursor on hover. */
export default function Experience() {
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      const vx = target.current.x - pos.current.x;
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%) rotate(${Math.max(-12, Math.min(12, vx * 0.08)) - 4}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const r = listRef.current!.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div className="exp-wrap">
      <ul className="exp" ref={listRef} onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
        {site.experience.map((x, i) => (
          <li
            key={x.company + x.from}
            className={`exp-row ${active !== null && active !== i ? "dim" : ""}`}
            onMouseEnter={() => setActive(i)}
            data-reveal
            style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
          >
            <span className="exp-num">{String(i + 1).padStart(2, "0")}</span>
            <div className="exp-main">
              <h3>
                {x.company}
                {x.to === "Now" && <span className="exp-now">Present</span>}
              </h3>
              <p>{x.role}</p>
            </div>
            <span className="exp-date">
              {x.from} — {x.to}
            </span>
          </li>
        ))}
        <div ref={floatRef} className={`exp-float ${active !== null ? "on" : ""}`} aria-hidden>
          {site.experience.map((x, i) => (
            <div key={i} className={`exp-float-item ${active === i ? "on" : ""}`}>
              <Cover cover={x.cover} title={x.company} subtitle={x.role} image={x.image} sizes="320px" />
            </div>
          ))}
        </div>
      </ul>
    </div>
  );
}
