/** Convert a design-pixel value (designed at 430px phone width) to a scalable CSS length. */
export const u = (n: number) => `calc(var(--u) * ${n})`;

export type Place = { top?: number; left?: number; right?: number; bottom?: number };

export function placeStyle(p: Place): Record<string, string> {
  const s: Record<string, string> = {};
  if (p.top !== undefined) s.top = u(p.top);
  if (p.left !== undefined) s.left = u(p.left);
  if (p.right !== undefined) s.right = u(p.right);
  if (p.bottom !== undefined) s.bottom = u(p.bottom);
  return s;
}

/** Tiny deterministic PRNG so server and client render identical decor. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
