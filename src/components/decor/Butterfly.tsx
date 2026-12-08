"use client";

import { useEffect, useRef } from "react";

type Pt = { x: number; y: number };

function cubicBezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

function cubicDeriv(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  };
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

type JourneySpec = {
  size: number;
  cycle: number;
  offset: number;
  leftRose: Pt;
  rightRose: Pt;
  skyPeak: Pt;
  flutterSeed: number;
};

const JOURNEY_BUTTERFLIES: JourneySpec[] = [
  {
    size: 40,
    cycle: 13.6,
    offset: 0,
    leftRose: { x: 54, y: 74 },
    rightRose: { x: 376, y: 74 },
    skyPeak: { x: 195, y: 285 },
    flutterSeed: 1.0,
  },
  {
    size: 32,
    cycle: 15.2,
    offset: 7.4,
    leftRose: { x: 68, y: 58 },
    rightRose: { x: 360, y: 60 },
    skyPeak: { x: 245, y: 345 },
    flutterSeed: 1.7,
  },
  {
    size: 28,
    cycle: 16.8,
    offset: 3.9,
    leftRose: { x: 42, y: 62 },
    rightRose: { x: 388, y: 66 },
    skyPeak: { x: 145, y: 390 },
    flutterSeed: 2.3,
  },
];

type HeroSpec = {
  size: number;
  cycle: number;
  offset: number;
  dir: 1 | -1; // 1 = left-to-right, -1 = right-to-left
  yBase: number;
  arcAmp: number;
  flutterSeed: number;
};

const HERO_BUTTERFLIES: HeroSpec[] = [
  { size: 36, cycle: 9.5, offset: 0.5, dir: 1, yBase: 485, arcAmp: 75, flutterSeed: 1.1 },
  { size: 30, cycle: 11.2, offset: 4.8, dir: -1, yBase: 360, arcAmp: 65, flutterSeed: 1.6 },
];

/**
 * Photorealistic Monarch butterflies.
 * - `journey` (default): 3 butterflies that flutter across twilight sky and rest on both roses.
 * - `hero`: 2 butterflies that glide left-to-right and right-to-left across the Hero sky & arch.
 */
export default function Butterfly({ variant = "journey" }: { variant?: "journey" | "hero" }) {
  const specs = variant === "hero" ? HERO_BUTTERFLIES : JOURNEY_BUTTERFLIES;
  const layerRef = useRef<HTMLDivElement>(null);
  const bugRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftWingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightWingRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let raf = 0;
    let lastTs = performance.now();
    const phases = specs.map(() => Math.random() * Math.PI * 2);
    const clocks = specs.map((b) => b.offset);
    let unit = layer.clientWidth / 430 || 1;

    const onResize = () => {
      unit = layer.clientWidth / 430 || 1;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const step = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const elapsedMs = now - lastTs;
      if (elapsedMs < 15) {
        raf = requestAnimationFrame(step);
        return;
      }
      const dt = Math.min(elapsedMs / 1000, 0.05);
      lastTs = now;

      if (variant === "hero") {
        HERO_BUTTERFLIES.forEach((spec, idx) => {
          const bug = bugRefs.current[idx];
          if (!bug) return;

          clocks[idx] = (clocks[idx] + dt) % spec.cycle;
          const raw = clocks[idx] / spec.cycle;
          const p0: Pt = spec.dir === 1 ? { x: -35, y: spec.yBase } : { x: 465, y: spec.yBase };
          const p1: Pt = spec.dir === 1 ? { x: 120, y: spec.yBase + spec.arcAmp } : { x: 310, y: spec.yBase + spec.arcAmp };
          const p2: Pt = spec.dir === 1 ? { x: 300, y: spec.yBase - spec.arcAmp * 0.7 } : { x: 130, y: spec.yBase - spec.arcAmp * 0.7 };
          const p3: Pt = spec.dir === 1 ? { x: 465, y: spec.yBase + 25 } : { x: -35, y: spec.yBase + 25 };

          const pos = cubicBezier(p0, p1, p2, p3, raw);
          const d = cubicDeriv(p0, p1, p2, p3, raw);
          pos.y += Math.sin(raw * Math.PI * 6 * spec.flutterSeed) * 14;
          const angleDeg = (Math.atan2(-d.y, d.x) * 180) / Math.PI + 90;

          phases[idx] += dt * 8.2 * Math.PI * 2;
          const wingAngle = (Math.sin(phases[idx]) * 0.5 + 0.5) * 66;
          const wingScale = Math.max(0.24, Math.cos((wingAngle * Math.PI) / 180));

          bug.style.transform = `translate3d(${(pos.x * unit).toFixed(1)}px, ${(-pos.y * unit).toFixed(1)}px, 0) translate(-50%, 50%) rotate(${angleDeg.toFixed(1)}deg)`;
          const lw = leftWingRefs.current[idx];
          const rw = rightWingRefs.current[idx];
          if (lw) lw.style.transform = `scaleX(${wingScale.toFixed(3)})`;
          if (rw) rw.style.transform = `scaleX(${wingScale.toFixed(3)})`;
        });
      } else {
        JOURNEY_BUTTERFLIES.forEach((spec, idx) => {
          const bug = bugRefs.current[idx];
          if (!bug) return;

          clocks[idx] = (clocks[idx] + dt) % spec.cycle;
          const elapsed = clocks[idx];
          const c = spec.cycle;
          const tEntry = c * 0.22;
          const tPerch1 = tEntry + 1.35;
          const tCross = tPerch1 + c * 0.30;
          const tPerch2 = tCross + 1.35;

          let pos: Pt;
          let angleDeg = 0;
          let flapHz = 7.5;
          let maxFlapDeg = 66;
          let flutterAmp = 1;

          if (elapsed < tEntry) {
            const raw = elapsed / tEntry;
            const t = easeInOutSine(raw);
            const p0 = spec.skyPeak;
            const p1 = { x: spec.skyPeak.x - 70, y: spec.skyPeak.y - 45 };
            const p2 = { x: spec.leftRose.x - 10, y: spec.leftRose.y + 78 };
            const p3 = spec.leftRose;
            pos = cubicBezier(p0, p1, p2, p3, t);
            const d = cubicDeriv(p0, p1, p2, p3, t);
            const settle = Math.sin(raw * Math.PI);
            pos.x += Math.sin(elapsed * 5.2 * spec.flutterSeed) * 6 * settle;
            pos.y += Math.cos(elapsed * 6.8 * spec.flutterSeed) * 5 * settle;
            const flightAng = (Math.atan2(-d.y, d.x) * 180) / Math.PI + 90;
            const blend = Math.pow(raw, 3);
            angleDeg = flightAng * (1 - blend) + -14 * blend;
            flapHz = 8.2 - 3.4 * Math.pow(raw, 2);
          } else if (elapsed < tPerch1) {
            const p = (elapsed - tEntry) / 1.35;
            pos = {
              x: spec.leftRose.x + Math.sin(p * Math.PI * 2) * 0.5,
              y: spec.leftRose.y + Math.sin(p * Math.PI * 2) * 0.7,
            };
            angleDeg = -14 + Math.sin(p * Math.PI) * 6;
            flapHz = 1.2;
            maxFlapDeg = 44;
            flutterAmp = 0.72;
          } else if (elapsed < tCross) {
            const raw = (elapsed - tPerch1) / (tCross - tPerch1);
            const t = easeInOutSine(raw);
            const p0 = spec.leftRose;
            const p1 = { x: 110, y: spec.skyPeak.y - 30 };
            const p2 = { x: 315, y: spec.skyPeak.y - 10 };
            const p3 = spec.rightRose;
            pos = cubicBezier(p0, p1, p2, p3, t);
            const d = cubicDeriv(p0, p1, p2, p3, t);
            const settle = Math.sin(raw * Math.PI);
            pos.x += Math.sin(elapsed * 4.8 * spec.flutterSeed) * 7 * settle;
            pos.y += Math.cos(elapsed * 6.3 * spec.flutterSeed) * 6 * settle;
            const flightAng = (Math.atan2(-d.y, d.x) * 180) / Math.PI + 90;
            const blend = Math.pow(raw, 3);
            angleDeg = flightAng * (1 - blend) + 14 * blend;
            flapHz = 8.4 - 3.2 * blend;
          } else if (elapsed < tPerch2) {
            const p = (elapsed - tCross) / 1.35;
            pos = {
              x: spec.rightRose.x + Math.sin(p * Math.PI * 2) * 0.5,
              y: spec.rightRose.y + Math.sin(p * Math.PI * 2) * 0.7,
            };
            angleDeg = 14 - Math.sin(p * Math.PI) * 6;
            flapHz = 1.2;
            maxFlapDeg = 44;
            flutterAmp = 0.72;
          } else {
            const raw = (elapsed - tPerch2) / (c - tPerch2);
            const t = easeInOutSine(raw);
            const p0 = spec.rightRose;
            const p1 = { x: spec.rightRose.x + 15, y: spec.rightRose.y + 125 };
            const p2 = { x: spec.skyPeak.x + 95, y: spec.skyPeak.y + 40 };
            const p3 = spec.skyPeak;
            pos = cubicBezier(p0, p1, p2, p3, t);
            const d = cubicDeriv(p0, p1, p2, p3, t);
            const settle = Math.sin(raw * Math.PI);
            pos.x += Math.sin(elapsed * 5.0 * spec.flutterSeed) * 7 * settle;
            pos.y += Math.cos(elapsed * 6.4 * spec.flutterSeed) * 6 * settle;
            angleDeg = (Math.atan2(-d.y, d.x) * 180) / Math.PI + 90;
            flapHz = 8.0;
          }

          phases[idx] += dt * flapHz * Math.PI * 2;
          const wingAngle = (Math.sin(phases[idx]) * 0.5 + 0.5) * maxFlapDeg * flutterAmp;
          const wingScale = Math.max(0.24, Math.cos((wingAngle * Math.PI) / 180));

          const px = pos.x * unit;
          const py = -pos.y * unit;
          bug.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, 50%) rotate(${angleDeg.toFixed(1)}deg)`;

          const lw = leftWingRefs.current[idx];
          const rw = rightWingRefs.current[idx];
          if (lw) lw.style.transform = `scaleX(${wingScale.toFixed(3)})`;
          if (rw) rw.style.transform = `scaleX(${wingScale.toFixed(3)})`;
        });
      }

      raf = requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (!raf && visible && !document.hidden) {
        lastTs = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) startLoop();
      else stopLoop();
    });
    io.observe(layer);

    const onVis = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stopLoop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, [specs, variant]);

  return (
    <div ref={layerRef} className="butterfly-layer" aria-hidden>
      {specs.map((spec, idx) => (
        <div
          key={idx}
          ref={(el) => {
            bugRefs.current[idx] = el;
          }}
          className="butterfly"
          style={{
            width: `calc(var(--u) * ${spec.size})`,
            height: `calc(var(--u) * ${(spec.size * 126) / 240})`,
          }}
        >
          <div
            ref={(el) => {
              leftWingRefs.current[idx] = el;
            }}
            className="bf-half l"
          >
            <img src="/images/butterfly.webp" alt="" width={240} height={126} loading={variant === "hero" ? "eager" : "lazy"} decoding="async" draggable={false} />
          </div>
          <div
            ref={(el) => {
              rightWingRefs.current[idx] = el;
            }}
            className="bf-half r"
          >
            <img src="/images/butterfly.webp" alt="" width={240} height={126} loading={variant === "hero" ? "eager" : "lazy"} decoding="async" draggable={false} />
          </div>
        </div>
      ))}
    </div>
  );
}
