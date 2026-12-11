import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { graph, personLd, websiteLd } from "@/lib/seo";

/** Public portfolio chrome: nav, footer, scroll reveals and site-wide schema. The admin area does not use it. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(websiteLd, personLd) }} />
    </>
  );
}
