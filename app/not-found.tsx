import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  // the root 404 sits outside the route groups, so it brings the site chrome itself
  return (
    <>
    <Header />
    <main id="main" className="page">
    <section className="wrap notfound">
      <p className="mono eyebrow">404</p>
      <h1 className="d1">
        This page took the walls down. <span className="script">Literally.</span>
      </h1>
      <p className="lede muted">Nothing lives here. The work does, though.</p>
      <div className="notfound__ctas">
        <Link href="/work" className="btn">
          See the work <span className="arrow">→</span>
        </Link>
        <Link href="/" className="text-link">
          Back home
        </Link>
      </div>
    </section>
    </main>
    <Footer />
    </>
  );
}
