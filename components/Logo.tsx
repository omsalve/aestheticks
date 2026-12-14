/* Brand marks are alpha masks (public/brand/*.png), so one asset takes any palette colour.
   Ratios: mark 713×800, wordmark 1600×297. */

/** The "mismatch" badge from the logo kit: pink mark on a green disc (Asset 11), flipping to its
    twin, a green mark on a pink disc (Asset 10), on hover. */
export function Badge({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`badge-logo ${className}`} style={{ "--s": `${size}px` } as React.CSSProperties} aria-hidden="true">
      <span className="badge-logo__disc" />
      <span className="badge-logo__mark" />
    </span>
  );
}

/** Header lockup: badge + green wordmark. */
export function Lockup({ size = 44 }: { size?: number }) {
  const wordH = Math.round(size * 0.56);
  const wordW = Math.round(wordH * (1600 / 297));
  return (
    <span className="lockup">
      <Badge size={size} />
      <span className="lockup__word-wrap">
        <span className="logo__word" style={{ width: wordW, height: wordH }} aria-hidden="true" />
      </span>
      <span className="sr-only">Aestheticks</span>
    </span>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark-art ${className}`} role="img" aria-label="Aestheticks">
      <span aria-hidden="true" />
    </span>
  );
}
