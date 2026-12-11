import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";
import { breadcrumbLd, graph, PERSON_ID } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: `Hire ${site.fullName} for social media management, Meta & TikTok ads, Facebook page growth, Shopify marketing or AI automation. Tell me about your brand.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact | ${site.fullName}`, url: "/contact", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.seo.title }] },
};

export default function ContactPage() {
  return (
    <section className="sec sec--first">
      <div className="wrap">
        <SectionHead as="h1" watermark="CONTACT" title="Let's Talk" />
        <div className="contact">
          <div className="contact-side" data-reveal>
            <p className="contact-lead">{site.cta.text}</p>
            <div className="contact-list">
              <div>
                <span>Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              {site.whatsapp && (
                <div>
                  <span>WhatsApp</span>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">+{site.whatsapp}</a>
                </div>
              )}
              <div>
                <span>Based in</span>
                <p>{site.location}</p>
              </div>
              <div>
                <span>Social</span>
                <p className="contact-soc">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  ))}
                </p>
              </div>
            </div>
          </div>
          <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <ContactForm />
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(
            { "@type": "ContactPage", name: `Contact | ${site.fullName}`, url: `${site.url}/contact`, about: { "@id": PERSON_ID } },
            breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])
          ),
        }}
      />
    </section>
  );
}
