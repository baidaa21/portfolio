import Image from "next/image";
import type { Cover as CoverT } from "@/content/site";

/**
 * Generated placeholder artwork for a project, built from simple shapes.
 * When a real image is supplied it is shown instead.
 */
export default function Cover({
  cover,
  title,
  subtitle,
  image,
  variant = 0,
  priority = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  cover: CoverT;
  title: string;
  subtitle?: string;
  image?: string;
  variant?: number;
  priority?: boolean;
  sizes?: string;
}) {
  if (image) {
    return (
      <div className="cover cover--img">
        <Image src={image} alt={`${title}${subtitle ? `: ${subtitle}` : ""}`} fill sizes={sizes} priority={priority} />
      </div>
    );
  }

  const style = {
    "--c-bg": cover.bg,
    "--c-ink": cover.ink,
    "--c-ac": cover.accent,
  } as React.CSSProperties;

  return (
    <div className={`cover cover--${cover.layout} v${variant % 3}`} style={style} role="img" aria-label={`${title} preview`}>
      {cover.layout === "web" && <Web title={title} subtitle={subtitle} />}
      {cover.layout === "phone" && <Phones title={title} />}
      {cover.layout === "dashboard" && <Dash title={title} metric={cover.metric} label={cover.metricLabel} />}
      {cover.layout === "social" && <Social title={title} metric={cover.metric} label={cover.metricLabel} />}
      {cover.layout === "flow" && <Flow title={title} nodes={cover.nodes} />}
      {cover.layout === "brand" && <Brand title={title} />}
    </div>
  );
}

function Web({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="cw">
      <div className="cw-bar">
        <i /><i /><i />
        <span className="cw-url" />
      </div>
      <div className="cw-body">
        <div className="cw-nav">
          <b>{title}</b>
          <span /><span /><span />
        </div>
        <div className="cw-hero">
          <div>
            <small>New Collection</small>
            <h4>{subtitle || title}</h4>
            <em className="cw-btn" />
          </div>
          <div className="cw-media"><div className="cw-obj" /></div>
        </div>
      </div>
    </div>
  );
}

function Phones({ title }: { title: string }) {
  return (
    <div className="cp">
      {[0, 1, 2].map((i) => (
        <div className={`cp-phone p${i}`} key={i}>
          <div className="cp-notch" />
          <small>{i === 1 ? title : i === 0 ? "Today" : "Progress"}</small>
          <div className={`cp-orb o${i}`} />
          <span /><span className="short" />
          <div className="cp-pill" />
        </div>
      ))}
    </div>
  );
}

function Dash({ title, metric, label }: { title: string; metric?: string; label?: string }) {
  return (
    <div className="cd">
      <aside>
        <b />
        <span /><span /><span /><span />
      </aside>
      <div className="cd-main">
        <div className="cd-top">
          <small>{label || title}</small>
          <strong>{metric || "$48,210"}</strong>
        </div>
        <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden>
          <polyline
            fill="none"
            stroke="var(--c-ac)"
            strokeWidth="2"
            points="0,90 20,82 40,86 60,70 80,74 100,58 120,64 140,44 160,52 180,36 200,42 220,28 240,34 260,18 280,24 300,10"
          />
          <polyline
            fill="none"
            stroke="currentColor"
            strokeOpacity=".25"
            strokeWidth="1.5"
            points="0,100 30,96 60,98 90,88 120,92 150,80 180,84 210,74 240,78 270,66 300,70"
          />
        </svg>
        <div className="cd-cards"><span /><span /><span /></div>
      </div>
    </div>
  );
}

function Brand({ title }: { title: string }) {
  return (
    <div className="cb">
      <div className="cb-mark">{title.charAt(0)}</div>
      <div className="cb-word">{title}</div>
      <div className="cb-sw"><i /><i /><i /></div>
    </div>
  );
}

function Social({ title, metric, label }: { title: string; metric?: string; label?: string }) {
  const handle = title.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return (
    <div className="cs">
      <div className="cs-phone">
        <div className="cp-notch" />
        <div className="cs-prof">
          <i className="cs-av">{title.charAt(0)}</i>
          <div className="cs-nums"><b>{metric || "24K"}</b><b>312</b><b>1.2K</b></div>
        </div>
        <small className="cs-handle">@{handle}</small>
        <div className="cs-grid">
          {Array.from({ length: 9 }).map((_, i) => <span key={i} className={`g${i % 4}`} />)}
        </div>
      </div>
      <div className="cs-card">
        <small>{label || "Reach"}</small>
        <strong>{metric || "+240%"}</strong>
        <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
          <polyline fill="none" stroke="var(--c-ac)" strokeWidth="2.5" points="0,26 14,22 28,24 42,15 56,17 70,9 84,11 100,2" />
        </svg>
      </div>
      <div className="cs-heart" aria-hidden>
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 4.4 2.6h2.4C14 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z" fill="currentColor" /></svg>
        <span>+1.4K</span>
      </div>
    </div>
  );
}

function Flow({ title, nodes: custom }: { title: string; nodes?: string[] }) {
  const nodes = custom?.length === 5 ? custom : ["Lead Ads", "AI Qualify", "WhatsApp", "CRM", "Calendar"];
  return (
    <div className="cf">
      <svg className="cf-lines" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden>
        <path d="M22 30 C 30 30, 30 17, 38 17 M22 30 C 30 30, 30 43, 38 43 M62 17 C 68 17, 68 30, 72 30 M62 43 C 68 43, 68 30, 72 30" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".5" strokeDasharray="1.4 1.2" />
      </svg>
      {nodes.map((n, i) => (
        <div key={n} className={`cf-node n${i}`}>
          <i />
          <span>{n}</span>
        </div>
      ))}
      <small className="cf-title">{title}</small>
    </div>
  );
}
