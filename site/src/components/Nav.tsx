"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { projects, site } from "@/content/site";
import Arrow from "./Arrow";

const links = [
  { href: "/#work", label: "Work", count: String(projects.length).padStart(2, "0") },
  { href: "/#services", label: "Services", count: String(site.services.length).padStart(2, "0") },
  { href: "/#experience", label: "Experience", count: `${site.yearsExperience}y+` },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const bar = document.querySelector<HTMLElement>(".nav-progress");
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setScrolled(y > 20);
      if (y > 300 && y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
      <span className="nav-progress" aria-hidden />
      <div className="nav-in wrap">
        <Link href="/" className="status" aria-label={`${site.fullName}, home`}>
          {site.available && <i className="dot" />}
          <span className="status-full">{site.available ? site.availableText : site.fullName}</span>
          <span className="status-short">{site.fullName}</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
              {l.count && <sup>({l.count})</sup>}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn btn--dark nav-cta">
          Let&apos;s talk <Arrow />
        </Link>

        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>

      <div className="drawer" aria-hidden={!open}>
        <nav className="wrap">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties}>
              {l.label}
              {l.count && <sup>{l.count}</sup>}
            </Link>
          ))}
          <div className="drawer-foot">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <div>{site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div>
          </div>
        </nav>
      </div>
    </header>
  );
}
