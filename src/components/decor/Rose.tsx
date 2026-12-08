"use client";

import { useState, type CSSProperties } from "react";
import { HeartSolid, Petal } from "./Ornaments";
import { placeStyle, u, type Place } from "./units";

type RoseProps = Place & {
  /** width in design px */
  width: number;
  rotate?: number;
  flip?: boolean;
  zIndex?: number;
  delay?: number;
  priority?: boolean;
};

type BurstItem = {
  id: number;
  dx: number;
  dy: number;
  rot: number;
  tone: string;
  kind: "petal" | "heart" | "spark";
  delay: number;
};

const BURST_TONES = ["#c3142c", "#d8283f", "#e0485a", "#f29ca8", "#ffd479"];

/** A single, independently positioned rose cluster with bloom, golden halo ripple, and petal + heart burst on tap. */
export default function Rose({ width, rotate = 0, flip = false, zIndex, delay = 0, priority = false, ...place }: RoseProps) {
  const [popId, setPopId] = useState(0);
  const [bursts, setBursts] = useState<BurstItem[]>([]);

  const handleTap = () => {
    const base = Date.now();
    setPopId(base);
    window.setTimeout(() => setPopId((cur) => (cur === base ? 0 : cur)), 700);

    const next: BurstItem[] = Array.from({ length: 16 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.3;
      const r = 42 + Math.random() * 52;
      const kind: BurstItem["kind"] = i % 4 === 0 ? "heart" : i % 4 === 2 ? "spark" : "petal";
      return {
        id: base + i,
        dx: Math.cos(a) * r,
        dy: Math.sin(a) * r - 18,
        rot: Math.random() * 180 - 90,
        tone: BURST_TONES[i % BURST_TONES.length],
        kind,
        delay: (i % 4) * 0.03,
      };
    });
    setBursts((b) => [...b.slice(-32), ...next]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x.id < base)), 1250);
  };

  const style = {
    ...placeStyle(place),
    width: u(width),
    "--r": `${rotate}deg`,
    animationDelay: `${delay}s`,
    zIndex,
  } as CSSProperties;

  return (
    <span
      role="button"
      tabIndex={0}
      className={`rose${popId ? " pop" : ""}`}
      style={style}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleTap();
        }
      }}
      aria-label="Bloom rose"
    >
      {popId > 0 && <span key={`halo-${popId}`} className="rose-halo" aria-hidden />}
      <span key={`img-${popId}`} className="rose-inner" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <img
          src="/images/roses.webp"
          srcSet="/images/roses-sm.webp 320w, /images/roses.webp 512w"
          sizes="150px"
          alt=""
          width={512}
          height={512}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      </span>
      {bursts.map((p) => (
        <span
          key={p.id}
          className={`rose-burst-item ${p.kind}`}
          style={
            {
              "--dx": `${p.dx.toFixed(1)}px`,
              "--dy": `${p.dy.toFixed(1)}px`,
              "--rot": `${p.rot.toFixed(0)}deg`,
              animationDelay: `${p.delay}s`,
            } as CSSProperties
          }
          aria-hidden
        >
          {p.kind === "petal" ? (
            <Petal tone={p.tone} />
          ) : p.kind === "heart" ? (
            <HeartSolid style={{ color: "#ff7a8a" }} />
          ) : (
            <span className="rose-spark-dot" />
          )}
        </span>
      ))}
    </span>
  );
}
