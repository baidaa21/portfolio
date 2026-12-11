import Link from "next/link";
import { site } from "@/content/site";
import Arrow from "./Arrow";

export default function CTA() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta-in" data-reveal>
        {site.available && (
          <span className="pill">
            <i className="dot" /> {site.availableText}
          </span>
        )}
        <h2 id="cta-title">
          {site.cta.title.split(" ").slice(0, -1).join(" ")} <em>{site.cta.title.split(" ").at(-1)}</em>
        </h2>
        <p>{site.cta.text}</p>
        <div className="cta-actions">
          <Link href="/contact" className="btn btn--dark btn--lg">
            Start a project <Arrow />
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn--ghost btn--lg">
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
