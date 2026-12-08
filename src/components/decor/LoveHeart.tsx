"use client";

import { useState, type CSSProperties } from "react";
import { HeartOutline, HeartSolid } from "./Ornaments";

type Burst = { id: number; dx: number; dy: number; rot: number };

/** Interactive heart with gentle heartbeat and click-to-burst floating hearts. */
export default function LoveHeart({
  className = "",
  overlay = false,
  size = 22,
}: {
  className?: string;
  overlay?: boolean;
  size?: number;
}) {
  const [loved, setLoved] = useState(false);
  const [pop, setPop] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);

  const trigger = () => {
    setLoved((v) => !v);
    setPop(true);
    window.setTimeout(() => setPop(false), 450);
    const base = Date.now();
    const next: Burst[] = Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.35;
      const r = 28 + Math.random() * 28;
      return { id: base + i, dx: Math.cos(a) * r, dy: Math.sin(a) * r, rot: Math.random() * 60 - 30 };
    });
    setBursts((b) => [...b, ...next]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x.id < base)), 1300);
  };

  return (
    <button
      type="button"
      className={`love-heart-btn${overlay ? " overlay" : ""}${loved ? " loved" : ""}${pop ? " pop" : ""} ${className}`.trim()}
      style={{ "--lh-size": size } as CSSProperties}
      onClick={trigger}
      aria-label="Send love"
      aria-pressed={loved}
    >
      {overlay ? (
        loved && <HeartSolid className="love-heart-svg solid" />
      ) : loved ? (
        <HeartSolid className="love-heart-svg solid" />
      ) : (
        <HeartOutline className="love-heart-svg outline" />
      )}
      {bursts.map((b) => (
        <span
          key={b.id}
          className="burst-heart"
          style={{ "--dx": `${b.dx}px`, "--dy": `${b.dy}px`, "--rot": `${b.rot}deg` } as CSSProperties}
        >
          <HeartSolid width="100%" height="100%" />
        </span>
      ))}
    </button>
  );
}

