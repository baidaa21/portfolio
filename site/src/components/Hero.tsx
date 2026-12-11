import Link from "next/link";
import { site } from "@/content/site";
import Portrait from "./Portrait";
import Arrow from "./Arrow";

function Letters({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span className="ch" key={i} style={{ "--i": i + offset } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap hero-in">
        <h1 id="hero-name" className="hero-name">
          <span className="sr">{site.fullName}, {site.role}</span>
          <span className="hn-outline" aria-hidden><Letters text={site.name.outline} /></span>
          <span className="hn-solid" aria-hidden><Letters text={site.name.solid} offset={site.name.outline.length} /></span>
        </h1>

        <div className="hero-stage">
          <div className="hero-copy">
            <p className="hero-role">{site.role}</p>
            <p className="hero-intro">{site.intro}</p>
            <Link href="/contact" className="btn btn--dark">
              Let&apos;s collaborate <Arrow />
            </Link>
            <ul className="hero-proof" aria-label="Highlights">
              <li><strong>{site.about.stats[0].value}</strong> views on one page</li>
              <li><strong>{site.brands.length}+</strong> brands</li>
              <li><strong>{site.yearsExperience}+</strong> years</li>
            </ul>
          </div>

          <div className="hero-portrait">
            <span className="hero-glow" aria-hidden />
            <Portrait />
          </div>

          <ul className="hero-social" aria-label="Social profiles">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
