import Link from "next/link";
import { site } from "@/content/site";
import LocalTime from "./LocalTime";
import Arrow from "./Arrow";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <p className="foot-label">Say hello</p>
            <a className="foot-mail" href={`mailto:${site.email}`}>
              {site.email} <Arrow />
            </a>
          </div>
          <div className="foot-cols">
            <div>
              <p className="foot-label">Menu</p>
              <Link href="/#work">Work</Link>
              <Link href="/#services">Services</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <p className="foot-label">Social</p>
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              ))}
            </div>
            <div>
              <p className="foot-label">Local time</p>
              <LocalTime />
              <span className="foot-muted">{site.location}</span>
            </div>
          </div>
        </div>
        <div className="foot-name" aria-hidden>
          {site.name.outline} <b>{site.name.solid}</b>
        </div>
        <div className="foot-bot">
          <span>© {year} {site.fullName}</span>
          <span>{site.role}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
