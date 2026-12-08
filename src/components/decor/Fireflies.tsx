import type { CSSProperties } from "react";
import { seeded, u } from "./units";

/** Warm golden drifting firefly lights for twilight backgrounds. */
export default function Fireflies({ count = 28, seed = 41 }: { count?: number; seed?: number }) {
  const rnd = seeded(seed);
  const items = Array.from({ length: count }, () => ({
    left: 4 + rnd() * 92,
    top: 6 + rnd() * 88,
    size: 3.5 + rnd() * 4.5,
    dx1: -26 + rnd() * 52,
    dy1: -28 + rnd() * 36,
    dx2: -32 + rnd() * 64,
    dy2: -42 + rnd() * 44,
    dur: 6 + rnd() * 7,
    delay: -rnd() * 12,
  }));

  return (
    <div className="fireflies" aria-hidden>
      {items.map((f, i) => (
        <span
          key={i}
          className="firefly"
          style={
            {
              left: `${f.left.toFixed(2)}%`,
              top: `${f.top.toFixed(2)}%`,
              width: u(f.size),
              height: u(f.size),
              "--dx1": f.dx1.toFixed(1),
              "--dy1": f.dy1.toFixed(1),
              "--dx2": f.dx2.toFixed(1),
              "--dy2": f.dy2.toFixed(1),
              "--dur": `${f.dur.toFixed(2)}s`,
              "--delay": `${f.delay.toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

