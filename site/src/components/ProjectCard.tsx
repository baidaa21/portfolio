import Link from "next/link";
import type { Project } from "@/content/site";
import Cover from "./Cover";
import Arrow from "./Arrow";

export default function ProjectCard({ p, i = 0, priority = false }: { p: Project; i?: number; priority?: boolean }) {
  const metric = p.results?.[0];
  return (
    <article className="card" data-reveal style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}>
      <Link href={`/work/${p.slug}`} className="card-link" aria-label={`${p.title}: ${p.subtitle}`}>
        <div className="card-media">
          <Cover cover={p.cover} title={p.title} subtitle={p.subtitle} image={p.image} variant={i} priority={priority} />
          <span className="card-go" aria-hidden><Arrow /></span>
        </div>
        <div className="card-info">
          <div className="card-text">
            <p className="card-eyebrow">
              {p.type} <span>·</span> {p.year}
            </p>
            <h3>{p.title}</h3>
            <p className="card-sub">{p.subtitle}</p>
          </div>
          {metric && (
            <div className="card-metric">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
