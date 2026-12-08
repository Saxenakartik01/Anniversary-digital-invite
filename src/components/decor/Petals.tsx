import type { CSSProperties } from "react";
import { Petal } from "./Ornaments";
import { seeded } from "./units";

const TONES = ["#c3142c", "#a50f24", "#d8283f", "#e0485a", "#b5122a"];

/** Falling rose petals that drift across the viewport (sticky overlay). */
export default function Petals({ count = 14 }: { count?: number }) {
  const rnd = seeded(42);
  const petals = Array.from({ length: count }, (_, i) => ({
    left: rnd() * 100,
    size: 9 + rnd() * 9,
    dur: 9 + rnd() * 9,
    delay: -rnd() * 18,
    drift: -60 + rnd() * 120,
    spin: 2 + rnd() * 3,
    tone: TONES[i % TONES.length],
  }));
  return (
    <div className="fx-layer" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              "--s": p.size.toFixed(1),
              "--dur": `${p.dur.toFixed(2)}s`,
              "--delay": `${p.delay.toFixed(2)}s`,
              "--drift": p.drift.toFixed(0),
              "--spin": `${p.spin.toFixed(2)}s`,
            } as CSSProperties
          }
        >
          <Petal tone={p.tone} />
        </span>
      ))}
    </div>
  );
}
