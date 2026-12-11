import Link from "next/link";
import type { Project } from "@/content/site";
import Cover from "./Cover";
import Arrow from "./Arrow";

/** Full-width case-study panel. Panels stack on top of each other while scrolling. */
export default function ProjectPanel({ p, i, total, priority = false }: { p: Project; i: number; total: number; priority?: boolean }) {
  const num = (n: number) => String(n).padStart(2, "0");
  return (
    <article
      className={`panel panel--${p.theme ?? "dark"}`}
      style={{ "--i": i } as React.CSSProperties}
      aria-labelledby={`panel-${p.slug}`}
    >
      <div className="panel-text">
        <div className="panel-top">
          <span className="panel-num">
            {num(i + 1)}
            <small>/{num(total)}</small>
          </span>
          <span className="panel-eyebrow">
            {p.type} · {p.year}
          </span>
        </div>

        <div>
          <h3 id={`panel-${p.slug}`}>{p.title}</h3>
          <p className="panel-sub">{p.subtitle}</p>
          <p className="panel-sum">{p.summary}</p>
        </div>

        {p.results?.length ? (
          <dl className="panel-results">
            {p.results.slice(0, 3).map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <Link href={`/work/${p.slug}`} className="btn panel-btn">
          View case study <Arrow />
        </Link>
      </div>

      <Link href={`/work/${p.slug}`} className="panel-media" tabIndex={-1} aria-hidden>
        <Cover cover={p.cover} title={p.title} subtitle={p.subtitle} image={p.image} priority={priority} sizes="(max-width: 900px) 100vw, 58vw" />
      </Link>
    </article>
  );
}
