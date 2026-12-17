import type { Metadata } from "next";
import Link from "next/link";
import { Marquee } from "@/components/home/Marquee";
import { MinimalBand } from "@/components/home/MinimalBand";

/* A page for the client to compare quieter versions of the service band under the home page hero.
   Not linked from the site and kept out of search. */
export const metadata: Metadata = {
  title: "Service band options",
  robots: { index: false, follow: false },
};

const OPTIONS = [
  {
    variant: "line",
    name: "One line",
    note: "A single row of words between two hairlines, with the small pink mark between them.",
  },
  {
    variant: "outline",
    name: "Two rows",
    note: "Solid and outlined words passing each other. No colour blocks and no tilt.",
  },
  {
    variant: "strip",
    name: "Thin strip",
    note: "A slim lime ticker in small capitals. The lightest of the set.",
  },
  {
    variant: "script",
    name: "Two voices",
    note: "Bold words take turns with the pink script from the brand type. Warmer, and the closest to the brand.",
  },
  {
    variant: "spot",
    name: "Spotlight",
    note: "Large, pale words that come into full colour as they pass the middle. On a computer, the light follows the pointer.",
  },
  {
    variant: "wave",
    name: "Wave",
    note: "One line riding a gentle curve across the page, with small pink dots between the words.",
  },
] as const;

export default function BandPreview() {
  return (
    <>
      <section className="wrap band-prev__head">
        <h1 className="d2">The service band, quieter.</h1>
        <p className="lede muted">
          Six minimal takes on the moving band under the home page hero. Each one drifts on its own, speeds up as you
          scroll and turns round when you scroll back up.
        </p>
      </section>

      {OPTIONS.map((o, i) => (
        <section key={o.variant} className="band-prev__option" aria-labelledby={`opt-${o.variant}`}>
          <div className="wrap band-prev__caption">
            <h2 id={`opt-${o.variant}`} className="h3">
              {String.fromCharCode(65 + i)}. {o.name}
            </h2>
            <p className="body muted">{o.note}</p>
          </div>
          <MinimalBand variant={o.variant} />
        </section>
      ))}

      <section className="band-prev__option band-prev__option--current" aria-labelledby="opt-current">
        <div className="wrap band-prev__caption">
          <h2 id="opt-current" className="h3">
            The band on the site today
          </h2>
          <p className="body muted">For comparison.</p>
        </div>
        <Marquee />
      </section>

      <div className="wrap band-prev__foot">
        <Link href="/" className="text-link">
          ← Back to the home page
        </Link>
      </div>
    </>
  );
}
