import Link from "next/link";
import Arrow from "@/components/Arrow";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="nf">
          <div className="wrap">
            <p className="nf-code">404</p>
            <h1>This page wandered off.</h1>
            <Link href="/" className="btn btn--dark">Back home <Arrow /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
