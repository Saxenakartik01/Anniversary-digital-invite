import { u } from "./units";

/** Animated warm light bloom (sun / hanging lanterns) layered over photos. */
export default function GlowSpot({ x, y, kind, delay = 0 }: { x: number; y: number; kind: "sun" | "lantern"; delay?: number }) {
  return (
    <span
      className={`glow-spot ${kind === "sun" ? "glow-sun" : "glow-lantern"}`}
      style={{ left: u(x), top: u(y), animationDelay: `${delay}s`, zIndex: 3 }}
      aria-hidden
    />
  );
}
