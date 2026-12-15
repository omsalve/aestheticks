import { logo as getLogo, opticalWidth } from "@/lib/logos";

/* A client logo drawn in the current text colour (a CSS mask over `currentColor`), so it always
   sits in our palette. Width is optically balanced: square marks and long wordmarks get the same
   visual weight. Falls back to the name in type when there is no logo file yet. */
export function LogoMark({
  logoKey,
  name,
  base,
  className = "",
  color,
}: {
  logoKey?: string;
  name: string;
  /** Width in px of a 2.4:1 wordmark; other shapes scale from it. */
  base: number;
  className?: string;
  /** Override the colour (used only on a brand's own page). */
  color?: string;
}) {
  const l = logoKey ? getLogo(logoKey) : undefined;
  if (!l) {
    return (
      <span className={`logo-mark logo-mark--type ${className}`} style={color ? { color } : undefined}>
        {name}
      </span>
    );
  }
  return (
    <span
      role="img"
      aria-label={name}
      className={`logo-mark ${className}`}
      style={
        {
          "--logo": `url(${l.src})`,
          "--w": `${Math.round(base * opticalWidth(l))}px`,
          aspectRatio: `${l.width} / ${l.height}`,
          color,
        } as React.CSSProperties
      }
    />
  );
}
