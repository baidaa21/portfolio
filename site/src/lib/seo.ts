import { projects, site, type Project } from "@/content/site";

export const abs = (path: string) => new URL(path, site.url).toString();

/** Only real profile links count as sameAs; bare network homepages are placeholders. */
export const profileLinks = site.socials.map((s) => s.href).filter((h) => new URL(h).pathname.replace(/\/$/, "") !== "");

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

export const personLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.fullName,
  url: site.url,
  image: abs(site.portrait),
  jobTitle: site.role,
  description: site.seo.description,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressCountry: "PK", addressLocality: site.location },
  worksFor: site.experience.filter((x) => x.to === "Now").map((x) => ({ "@type": "Organization", name: x.company })),
  knowsAbout: site.services.map((s) => s.title),
  ...(profileLinks.length ? { sameAs: profileLinks } : {}),
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: site.url,
  name: site.fullName,
  description: site.seo.description,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: abs(x.path) })),
});

export const projectImage = (p: Project) => p.image ?? p.gallery?.find((m) => !m.video)?.src;

export const projectListLd = {
  "@type": "ItemList",
  name: `${site.fullName} case studies`,
  itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${p.slug}`), name: `${p.title}: ${p.subtitle}` })),
};

export const graph = (...nodes: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
