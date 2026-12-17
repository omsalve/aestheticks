import { logo as getLogo, opticalWidth } from "@/lib/logos";

/* A client logo drawn in the current text colour (a CSS mask over `currentColor`), so it always
   sits in our palette. Width is optically balanced: square marks and long wordmarks get the same
   visual weight. Falls back to the name in type when there is no logo file yet.
   `trueColor` stacks the brand's own colour version on top; CSS fades it in (lattice hover). */
export function LogoMark({
  logoKey,
  name,
  base,
  className = "",
  color,
  trueColor = false,
}: {
  logoKey?: string;
  name: string;
  /** Width in px of a 2.4:1 wordmark; other shapes scale from it. */
  base: number;
  className?: string;
  /** Override the colour (used only on a brand's own page). */
  color?: string;
  /** Also render the true-colour logo, hidden until a parent shows it. */
  trueColor?: boolean;
}) {
  const l = logoKey ? getLogo(logoKey) : undefined;
  if (!l) {
    return (
      <span className={`logo-mark logo-mark--type ${className}`} style={color ? { color } : undefined}>
        {name}
      </span>
    );
  }
  const style = {
    "--logo": `url(${l.src})`,
    "--w": `${Math.round(base * opticalWidth(l))}px`,
    aspectRatio: `${l.width} / ${l.height}`,
    color,
  } as React.CSSProperties;
  if (trueColor && l.color) {
    return (
      <span role="img" aria-label={name} className={`logo-mark logo-mark--duo ${className}`} style={style}>
        <span className="logo-mark__ink" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element -- a small static PNG layered over its mask */}
        <img className="logo-mark__color" src={l.color.src} width={l.color.width} height={l.color.height} alt="" loading="lazy" decoding="async" />
      </span>
    );
  }
  return <span role="img" aria-label={name} className={`logo-mark ${className}`} style={style} />;
}
