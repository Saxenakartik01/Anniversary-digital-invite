import type { CSSProperties } from "react";
import { seeded, u } from "./units";

type Props = {
  count?: number;
  seed?: number;
  /** vertical band (percent) where sparkles appear */
  band?: [number, number];
};

/** Twinkling golden dust particles. */
export default function Sparkles({ count = 26, seed = 7, band = [0, 100] }: Props) {
  const rnd = seeded(seed);
  const items = Array.from({ length: count }, () => ({
    left: rnd() * 100,
    top: band[0] + rnd() * (band[1] - band[0]),
    size: 2 + rnd() * 5,
    d: 2.5 + rnd() * 3.5,
    delay: -rnd() * 6,
  }));
  return (
    <div className="sparkles" aria-hidden>
      {items.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: u(s.size),
              height: u(s.size),
              "--d": `${s.d.toFixed(2)}s`,
              "--delay": `${s.delay.toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
