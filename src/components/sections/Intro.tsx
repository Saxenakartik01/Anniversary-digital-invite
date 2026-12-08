"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Butterfly from "@/components/decor/Butterfly";
import LoveHeart from "@/components/decor/LoveHeart";
import { HeroDivider2, Petal } from "@/components/decor/Ornaments";

type Spark = { id: number; dx: number; dy: number; rot: number; tone?: string };

const HANGING_LAMPS = [
  { id: "hang-1", src: "/images/intro-hang-1.webp", left: "10.4%", top: "17.0%", width: "11.1%", aspect: "64 / 138", delay: "0s" },
  { id: "hang-2", src: "/images/intro-hang-2.webp", left: "22.2%", top: "7.2%", width: "12.2%", aspect: "70 / 148", delay: "0.9s" },
  { id: "hang-3", src: "/images/intro-hang-3.webp", left: "83.0%", top: "17.0%", width: "10.8%", aspect: "62 / 144", delay: "1.6s" },
];

const BOTTOM_LAMPS = [
  { id: "bot-l", src: "/images/intro-bot-l.webp", left: "2.8%", top: "70.9%", width: "17.7%", aspect: "102 / 150", delay: "0.3s" },
  { id: "bot-r", src: "/images/intro-bot-r.webp", left: "84.5%", top: "77.8%", width: "13.8%", aspect: "78 / 118", delay: "1.2s" },
];

const FLOWERS = [
  { id: "fl-tl", src: "/images/intro-flower-tl.webp", left: "4.2%", top: "0%", width: "21.5%", aspect: "124 / 128", delay: "0s" },
  { id: "fl-tr", src: "/images/intro-flower-tr.webp", left: "79.5%", top: "4.1%", width: "20.5%", aspect: "118 / 112", delay: "1.1s" },
  { id: "fl-ml", src: "/images/intro-flower-ml.webp", left: "0%", top: "61.3%", width: "12.5%", aspect: "72 / 96", delay: "0.6s" },
  { id: "fl-bl", src: "/images/intro-flower-bl.webp", left: "0%", top: "82.4%", width: "11.8%", aspect: "68 / 116", delay: "1.8s" },
  { id: "fl-br", src: "/images/intro-flower-br.webp", left: "90.3%", top: "72.8%", width: "9.7%", aspect: "56 / 86", delay: "1.4s" },
];

const MAGENTA_TONES = ["#e62e7b", "#ff4f97", "#c91864", "#ff85b3", "#ffd479"];

function IntroLamp({
  kind,
  src,
  left,
  top,
  width,
  aspect,
  delay,
}: {
  kind: "hang" | "bot";
  src: string;
  left: string;
  top: string;
  width: string;
  aspect: string;
  delay: string;
}) {
  const [popId, setPopId] = useState(0);
  const [sparks, setSparks] = useState<Spark[]>([]);

  const handleClick = () => {
    const base = Date.now();
    setPopId(base);
    window.setTimeout(() => setPopId((c) => (c === base ? 0 : c)), 1650);

    const count = kind === "hang" ? 8 : 10;
    const next: Spark[] = Array.from({ length: count }, (_, i) => {
      const a = kind === "hang" ? Math.random() * Math.PI * 2 : -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      const r = 24 + Math.random() * 34;
      return {
        id: base + i,
        dx: Math.cos(a) * r,
        dy: Math.sin(a) * r - (kind === "bot" ? 18 : 6),
        rot: Math.random() * 90 - 45,
      };
    });
    setSparks((s) => [...s.slice(-16), ...next]);
    window.setTimeout(() => setSparks((s) => s.filter((x) => x.id < base)), 1100);
  };

  return (
    <span
      role="button"
      tabIndex={0}
      className={`intro-lamp ${kind}${popId ? " pop" : ""}`}
      style={{ left, top, width, aspectRatio: aspect, animationDelay: delay }}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={kind === "hang" ? "Swing hanging lamp" : "Glow bottom lamp"}
    >
      <span className="intro-lamp-glow" style={{ animationDelay: delay }} aria-hidden />
      {popId > 0 && <span key={`aura-${popId}`} className="intro-lamp-flash" aria-hidden />}
      <img key={`img-${popId}`} src={src} alt="" loading="eager" decoding="async" draggable={false} />
      {sparks.map((s) => (
        <span
          key={s.id}
          className="intro-spark"
          style={{ "--dx": `${s.dx.toFixed(1)}px`, "--dy": `${s.dy.toFixed(1)}px` } as CSSProperties}
          aria-hidden
        />
      ))}
    </span>
  );
}

function IntroFlower({
  src,
  left,
  top,
  width,
  aspect,
  delay,
}: {
  src: string;
  left: string;
  top: string;
  width: string;
  aspect: string;
  delay: string;
}) {
  const [popId, setPopId] = useState(0);
  const [petals, setPetals] = useState<Spark[]>([]);

  const handleClick = () => {
    const base = Date.now();
    setPopId(base);
    window.setTimeout(() => setPopId((c) => (c === base ? 0 : c)), 680);

    const next: Spark[] = Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.35;
      const r = 32 + Math.random() * 42;
      return {
        id: base + i,
        dx: Math.cos(a) * r,
        dy: Math.sin(a) * r - 12,
        rot: Math.random() * 160 - 80,
        tone: MAGENTA_TONES[i % MAGENTA_TONES.length],
      };
    });
    setPetals((p) => [...p.slice(-20), ...next]);
    window.setTimeout(() => setPetals((p) => p.filter((x) => x.id < base)), 1150);
  };

  return (
    <span
      role="button"
      tabIndex={0}
      className={`intro-flower${popId ? " pop" : ""}`}
      style={{ left, top, width, aspectRatio: aspect, animationDelay: delay }}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label="Bloom roses"
    >
      {popId > 0 && <span key={`halo-${popId}`} className="intro-flower-halo" aria-hidden />}
      <img key={`img-${popId}`} src={src} alt="" loading="eager" decoding="async" draggable={false} />
      {petals.map((p) => (
        <span
          key={p.id}
          className="intro-petal-burst"
          style={{ "--dx": `${p.dx.toFixed(1)}px`, "--dy": `${p.dy.toFixed(1)}px`, "--rot": `${p.rot.toFixed(0)}deg` } as CSSProperties}
          aria-hidden
        >
          <Petal tone={p.tone} />
        </span>
      ))}
    </span>
  );
}

/** Full-screen intro cover over the Hero page; lifts away with animation to reveal Hero on click or swipe. */
export default function Intro() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const touchY = useRef<number | null>(null);

  useEffect(() => {
    if (gone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [gone]);

  const enterHero = useCallback(() => {
    if (leaving || gone) return;
    window.scrollTo(0, 0);
    setLeaving(true);
    window.setTimeout(() => {
      window.dispatchEvent(new Event("anniv:enter"));
    }, 180);
    window.setTimeout(() => {
      setGone(true);
    }, 1050);
  }, [leaving, gone]);

  if (gone) return null;

  return (
    <section
      id="top"
      className={`intro${leaving ? " leaving" : ""}`}
      aria-label="Invitation cover"
      onTouchStart={(e) => {
        touchY.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        if (touchY.current === null) return;
        const dy = e.changedTouches[0].clientY - touchY.current;
        touchY.current = null;
        if (dy < -45) enterHero();
      }}
    >
      <img
        className="intro-bg"
        src="/images/intro-bg.webp"
        srcSet="/images/intro-bg-sm.webp 430w, /images/intro-bg.webp 576w"
        sizes="(max-width: 600px) 100vw, 430px"
        alt="Starry crescent moon sky fading into a rose-framed sunset beach"
        width={576}
        height={1024}
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />

      {/* Separate interactive hanging lamps */}
      {HANGING_LAMPS.map((l) => (
        <IntroLamp key={l.id} kind="hang" {...l} />
      ))}

      {/* Separate interactive bottom lamps */}
      {BOTTOM_LAMPS.map((l) => (
        <IntroLamp key={l.id} kind="bot" {...l} />
      ))}

      {/* Separate interactive magenta rose flower clusters */}
      {FLOWERS.map((f) => (
        <IntroFlower key={f.id} {...f} />
      ))}

      {/* 2 Monarch butterflies fluttering across the intro cover */}
      <Butterfly variant="hero" />

      {/* Center invitation typography */}
      <div className="intro-copy hero-enter">
        <p className="intro-invite" style={{ margin: 0 }}>
          You are cordially
          <br />
          invited to our
        </p>
        <h2 className="script intro-anniv" style={{ margin: 0 }}>
          <span className="gold-text">Anniversary</span>
        </h2>
        <div className="hero-heart-wrap">
          <HeroDivider2 className="intro-divider" style={{ color: "#f6d590" }} />
          <LoveHeart overlay size={19} />
        </div>
        <p className="intro-sub" style={{ margin: 0 }}>
          A celebration of love,
          <br />
          togetherness &amp; forever.
        </p>
      </div>

      {/* Bottom Swipe to Begin CTA */}
      <div className="intro-cta">
        <button type="button" className="intro-begin-btn" onClick={enterHero}>
          <span>Tap to Begin</span>
          <span aria-hidden>→</span>
        </button>
      </div>
    </section>
  );
}
