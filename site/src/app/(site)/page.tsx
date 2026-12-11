import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SectionHead from "@/components/SectionHead";
import WorkGrid from "@/components/WorkGrid";
import Services from "@/components/Services";
import About from "@/components/About";
import Experience from "@/components/Experience";
import CTA from "@/components/CTA";
import Brands from "@/components/Brands";
import { site } from "@/content/site";
import { abs, graph, PERSON_ID, projectListLd } from "@/lib/seo";

const homeLd = graph(
  {
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: `${site.fullName}: ${site.role}`,
    url: site.url,
    image: abs(site.portrait),
    description: site.seo.description,
    email: site.email,
    founder: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    address: { "@type": "PostalAddress", addressCountry: "PK", addressLocality: site.location },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: site.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.text, provider: { "@id": PERSON_ID } },
      })),
    },
  },
  projectListLd
);

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      <section id="work" className="sec" aria-label="Selected work">
        <div className="wrap">
          <SectionHead watermark="PORTFOLIO" title="Selected Work" />
          <WorkGrid limit={4} />
        </div>
      </section>

      <section id="brands" className="sec sec--tight" aria-label="Brands">
        <div className="wrap">
          <SectionHead watermark="CLIENTS" title="Brands I've worked with" aside={<span>{site.brands.length}+ brands in auto, retail, finance, tech and more</span>} />
          <Brands />
        </div>
      </section>

      <section id="services" className="sec" aria-label="Services">
        <div className="wrap">
          <SectionHead watermark="SERVICES" title="Services" aside={<span>What I can do for you</span>} />
          <Services />
        </div>
      </section>

      <section id="about" className="sec" aria-label="About">
        <div className="wrap">
          <SectionHead watermark="ABOUT" title="About" />
          <About />
        </div>
      </section>

      <section id="experience" className="sec sec--dark" aria-label="Experience">
        <div className="wrap">
          <SectionHead watermark="EXPERIENCE" title="Experience" aside={<span>{site.yearsExperience}+ years of experience</span>} />
          <Experience />
        </div>
      </section>

      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeLd }} />
    </>
  );
}
