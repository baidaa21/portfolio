import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/content/site";
import { abs, breadcrumbLd, graph, PERSON_ID, projectImage } from "@/lib/seo";
import Cover from "@/components/Cover";
import ProjectCard from "@/components/ProjectCard";
import CTA from "@/components/CTA";
import MediaItem from "@/components/MediaItem";
import Arrow from "@/components/Arrow";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.title}: ${p.subtitle} Case Study`;
  const image = projectImage(p);
  const images = image ? [{ url: image, width: 1600, height: 1100, alt: `${p.title}: ${p.subtitle}` }] : undefined;
  return {
    title,
    description: p.summary,
    keywords: [p.title, p.client, p.type, ...p.services, `${p.type} case study`, site.fullName],
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.summary, type: "article", url: `/work/${p.slug}`, siteName: site.fullName, images },
    twitter: { card: "summary_large_image", title, description: p.summary, images: image ? [image] : undefined },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const more = [projects[(idx + 1) % projects.length], projects[(idx + 2) % projects.length]];
  const gallery = p.gallery ?? [];
  const allPages = gallery.length > 0 && gallery.every((m) => m.scroll);

  const image = projectImage(p);
  const ld = graph(
    {
      "@type": "CreativeWork",
      "@id": abs(`/work/${p.slug}#case-study`),
      name: `${p.title}: ${p.subtitle}`,
      headline: `${p.title}: ${p.subtitle}`,
      description: p.summary,
      abstract: p.body.join(" "),
      url: abs(`/work/${p.slug}`),
      ...(image ? { image: abs(image) } : {}),
      dateCreated: p.year.slice(0, 4),
      genre: p.type,
      keywords: [p.type, ...p.services].join(", "),
      about: { "@type": "Organization", name: p.client },
      author: { "@id": PERSON_ID },
      creator: { "@id": PERSON_ID },
      inLanguage: "en",
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
      { name: p.title, path: `/work/${p.slug}` },
    ])
  );

  return (
    <>
      <article className="case">
        <div className="wrap">
          <div className="case-top" data-reveal>
            <Link href="/#work" className="btn btn--ghost btn--sm">
              <span className="back">←</span> Back
            </Link>
            {site.available && (
              <span className="pill">
                <i className="dot" /> {site.availableText}
              </span>
            )}
          </div>

          <header className="case-head">
            <div data-reveal>
              <ul className="tags">
                <li>{p.type}</li>
                <li>{p.client}</li>
              </ul>
              <h1>
                {p.title}
                <span className="sr">: {p.subtitle}</span>
              </h1>
              <p className="case-sub">{p.subtitle}</p>
              <p className="case-sum">{p.summary}</p>
              <div className="case-actions">
                {p.liveUrl ? (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--dark">
                    Live preview <Arrow />
                  </a>
                ) : null}
                <Link href="/contact" className={`btn ${p.liveUrl ? "btn--ghost" : "btn--dark"}`}>
                  Start a similar project <Arrow />
                </Link>
              </div>
            </div>
            <dl className="case-meta" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <div><dt>Service</dt><dd>{p.services.join(", ")}</dd></div>
              <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
              <div><dt>Year</dt><dd>{p.year}</dd></div>
              <div><dt>Tools</dt><dd>{p.tools.join(", ")}</dd></div>
            </dl>
          </header>

          <div className="case-hero" data-reveal>
            <Cover cover={p.cover} title={p.title} subtitle={p.subtitle} image={p.image} priority sizes="100vw" />
          </div>

          {p.results?.length ? (
            <dl className="results">
              {p.results.map((r, i) => (
                <div key={r.label} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="case-body">
            {p.body.map((t, i) => (
              <p key={i} data-reveal>{t}</p>
            ))}
          </div>

          {p.reels?.length ? (
            <div className="case-reels">
              {p.reels.map((m, i) => (
                <MediaItem key={m.src} m={m} alt={m.caption || `${p.title} video ${i + 1}`} />
              ))}
            </div>
          ) : null}

          {p.posts?.length ? (
            <div className="case-posts">
              {p.posts.map((m, i) => (
                <MediaItem key={m.src + i} m={m} alt={`${m.caption || p.title} social media post`} />
              ))}
            </div>
          ) : null}

          {gallery.length ? (
            <div className={`case-gallery ${allPages ? "case-gallery--pages" : ""}`}>
              {gallery.map((m, i) => (
                <MediaItem
                  key={m.src}
                  m={m}
                  alt={m.caption || `${p.title} screenshot ${i + 1}`}
                  className={!allPages && i === 0 ? "wide" : ""}
                />
              ))}
            </div>
          ) : null}
        </div>
      </article>

      <section className="sec">
        <div className="wrap">
          <div className="more-head" data-reveal>
            <h2>More work</h2>
            <Link href="/work" className="btn btn--ghost btn--sm">View all <Arrow /></Link>
          </div>
          <div className="grid">
            {more.map((m, i) => <ProjectCard key={m.slug} p={m} i={i} />)}
          </div>
        </div>
      </section>

      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
    </>
  );
}
