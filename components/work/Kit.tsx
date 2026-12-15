import Image from "next/image";
import type { Project } from "@/lib/projects";
import { LogoMark } from "@/components/LogoMark";

/* The brand's own kit, on its own page only: the logo in its real colours on its own ground, the
   palette as swatches and the typefaces. Everywhere else on the site, logos stay in our palette. */

/** WCAG relative luminance of a #rrggbb colour. */
function lum(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
const onColour = (hex: string) => (lum(hex) < 0.36 ? "#ffffff" : "#141414");

export function Kit({ project: p }: { project: Project }) {
  const k = p.kit!;
  const dark = lum(k.bg) < 0.36;
  return (
    <section className="wrap kit" aria-label={`${p.client} brand kit`}>
      <div
        className={`kit__plate${dark ? " kit__plate--dark" : ""}`}
        style={{ "--kit-bg": k.bg, "--kit-ink": k.ink } as React.CSSProperties}
        data-reveal
      >
        <div className="kit__logo">
          <LogoMark logoKey={p.logo} name={p.client} base={440} color="var(--kit-ink)" />
          {k.note && <p className="kit__note">{k.note}</p>}
        </div>
        <div className="kit__side">
          <div>
            <p className="kit__label mono">Colour</p>
            <ul className={`kit__palette${k.palette.length > 4 ? " kit__palette--many" : ""}`}>
              {k.palette.map((sw, i) => (
                <li
                  key={sw.hex + i}
                  className="kit__swatch"
                  style={{ "--sw": sw.hex, "--sw-text": onColour(sw.hex), "--i": i } as React.CSSProperties}
                >
                  {sw.name && <span className="kit__swname">{sw.name}</span>}
                  <span className="kit__hex mono">{sw.hex}</span>
                </li>
              ))}
            </ul>
          </div>
          {k.fonts && (
            <div>
              <p className="kit__label mono">Type</p>
              <ul className="kit__fonts">
                {k.fonts.map((f) => (
                  <li key={f.name}>
                    <span className="kit__font">{f.name}</span>
                    <span className="kit__role mono">{f.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Old logo → new logo, side by side. */
export function BeforeAfter({ project: p }: { project: Project }) {
  const b = p.before!;
  const k = p.kit;
  return (
    <section className="wrap ba" aria-label="The logo, before and after">
      <figure className="ba__card ba__card--before" data-reveal>
        <div className="ba__stage">
          <Image className="ba__old" src={b.src} width={b.width} height={b.height} alt={b.alt} sizes="300px" />
        </div>
        <figcaption className="ba__cap">Before</figcaption>
      </figure>
      <span className="ba__arrow" aria-hidden="true">
        →
      </span>
      <figure
        className="ba__card ba__card--after"
        style={{ "--kit-bg": k?.bg ?? "var(--ink)", "--kit-ink": k?.ink ?? "var(--ground)" } as React.CSSProperties}
        data-reveal
      >
        <div className="ba__stage">
          <LogoMark logoKey={p.logo} name={`${p.client}, the new logo`} base={320} color="var(--kit-ink)" />
        </div>
        <figcaption className="ba__cap">After</figcaption>
      </figure>
    </section>
  );
}
