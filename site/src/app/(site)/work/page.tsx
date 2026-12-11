import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import WorkGrid from "@/components/WorkGrid";
import CTA from "@/components/CTA";
import { site } from "@/content/site";
import { breadcrumbLd, graph, projectListLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description: `Social media, Meta ads, Facebook growth, Shopify and AI automation case studies by ${site.fullName}, with real numbers from real clients.`,
  alternates: { canonical: "/work" },
  openGraph: { title: `Work & Case Studies | ${site.fullName}`, url: "/work", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.seo.title }] },
};

export default function WorkPage() {
  return (
    <>
      <section className="sec sec--first">
        <div className="wrap">
          <SectionHead as="h1" watermark="PORTFOLIO" title="All Work" aside={<span>Client projects and the results they delivered</span>} />
          <WorkGrid showViewAll={false} />
        </div>
      </section>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(
            { "@type": "CollectionPage", name: `Work & Case Studies | ${site.fullName}`, url: `${site.url}/work`, mainEntity: projectListLd },
            breadcrumbLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])
          ),
        }}
      />
    </>
  );
}
