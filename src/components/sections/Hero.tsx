"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Butterfly from "@/components/decor/Butterfly";
import GlowSpot from "@/components/decor/GlowSpot";
import LoveHeart from "@/components/decor/LoveHeart";
import Petals from "@/components/decor/Petals";
import Rose from "@/components/decor/Rose";
import Sparkles from "@/components/decor/Sparkles";
import { Chevron, HeartSolid, HeroDivider, HeroDivider2 } from "@/components/decor/Ornaments";

type CoupleBurst = { id: number; dx: number; dy: number; rot: number; kind: "heart" | "spark"; delay: number };

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [couplePopId, setCouplePopId] = useState(0);
  const [coupleBursts, setCoupleBursts] = useState<CoupleBurst[]>([]);
  const [heroEntered, setHeroEntered] = useState(false);

  useEffect(() => {
    const onEnter = () => setHeroEntered(true);
    window.addEventListener("anniv:enter", onEnter);
    return () => window.removeEventListener("anniv:enter", onEnter);
  }, []);

  const handleCoupleTap = () => {
    const base = Date.now();
    setCouplePopId(base);
    window.setTimeout(() => setCouplePopId((cur) => (cur === base ? 0 : cur)), 780);

    const next: CoupleBurst[] = Array.from({ length: 14 }, (_, i) => {
      const a = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7; // bias upward & outward
      const r = 46 + Math.random() * 68;
      return {
        id: base + i,
        dx: Math.cos(a) * r + (Math.random() - 0.5) * 34,
        dy: Math.sin(a) * r - 14,
        rot: Math.random() * 60 - 30,
        kind: i % 3 === 0 ? "spark" : "heart",
        delay: (i % 5) * 0.04,
      };
    });
    setCoupleBursts((b) => [...b.slice(-28), ...next]);
    window.setTimeout(() => setCoupleBursts((b) => b.filter((x) => x.id < base)), 1400);
  };

  // Gentle multi-layer parallax for a cinematic feel.
  useEffect(() => {
    let raf = 0;
    let h = heroRef.current?.offsetHeight ?? 800;
    let lastY = -1;
    const measure = () => {
      h = heroRef.current?.offsetHeight ?? 800;
    };
    const update = () => {
      raf = 0;
      const y = Math.min(Math.max(window.scrollY, 0), h);
      if (y === lastY) return;
      lastY = y;
      if (bgRef.current) bgRef.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
      if (sceneRef.current) sceneRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
        copyRef.current.style.opacity = String(Math.max(0, 1 - y / (h * 0.6)));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      lastY = -1;
      measure();
      onScroll();
    };
    const el = heroRef.current;
    let io: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          el.dataset.offscreen = entry.isIntersecting ? "0" : "1";
        },
        { rootMargin: "150px 0px" },
      );
      io.observe(el);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header id="hero" className="hero" ref={heroRef}>
      {/* Layer 1 — sunset sky & ocean */}
      <div className="hero-bg" ref={bgRef} aria-hidden>
        <img
          src="/images/hero-arch.webp"
          srcSet="/images/hero-arch-sm.webp 430w, /images/hero-arch.webp 576w"
          sizes="(max-width: 600px) 100vw, 430px"
          alt=""
          width={576}
          height={1024}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      {/* Layer 2 — floral arch, couple, lantern & sun glows */}
      <div ref={sceneRef} style={{ position: "absolute", inset: 0, zIndex: 3 }}>
        <div className="hero-scene">
          <img
            src="/images/hero-arch.webp"
            srcSet="/images/hero-arch-sm.webp 430w, /images/hero-arch.webp 576w"
            sizes="(max-width: 600px) 100vw, 430px"
            alt="A rose floral arch with hanging lanterns on the beach at sunset"
            width={576}
            height={1024}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <GlowSpot kind="sun" x={177} y={577} />
        <GlowSpot kind="lantern" x={136} y={461} />
        <GlowSpot kind="lantern" x={273} y={478} delay={0.9} />
        <span
          role="button"
          tabIndex={0}
          className={`hero-couple${couplePopId ? " pop" : ""}`}
          onClick={handleCoupleTap}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCoupleTap();
            }
          }}
          aria-label="Send love to the couple"
        >
          {couplePopId > 0 && <span key={`aura-${couplePopId}`} className="couple-aura" aria-hidden />}
          {coupleBursts.map((b) => (
            <span
              key={b.id}
              className={`couple-burst ${b.kind}`}
              style={
                {
                  "--dx": `${b.dx.toFixed(1)}px`,
                  "--dy": `${b.dy.toFixed(1)}px`,
                  "--rot": `${b.rot.toFixed(0)}deg`,
                  animationDelay: `${b.delay}s`,
                } as CSSProperties
              }
              aria-hidden
            >
              {b.kind === "heart" ? <HeartSolid /> : <span className="couple-spark-dot" />}
            </span>
          ))}
        </span>
      </div>

      <Petals count={10} />
      <Sparkles count={14} seed={11} band={[8, 70]} />
      <Butterfly variant="hero" />

      {/* Layer 3 — invitation copy */}
      <div className="hero-copy" ref={copyRef}>
        <div className={heroEntered ? "hero-enter" : "hero-wait"}>
          <h2 className="script t-forever glow-cream" style={{ margin: 0 }}>
            Together Forever
          </h2>
          <div className="hero-heart-wrap hero-heart-top-wrap">
            <HeroDivider className="hero-divider" style={{ color: "#f6dcaa" }} />
            <LoveHeart overlay size={19} className="hero-heart-top" />
          </div>
          <p className="t-invite" style={{ margin: 0 }}>
            You are cordially invited to our
          </p>
          <h1 className="script t-anniv" style={{ margin: 0 }}>
            <span className="gold-text">Anniversary</span>
          </h1>
          <p className="t-celebr" style={{ margin: 0 }}>
            CELEBRATION
          </p>
          <div className="hero-heart-wrap hero-heart-bottom-wrap">
            <HeroDivider2 className="hero-divider-2" style={{ color: "#f6d590" }} />
            <LoveHeart overlay size={18} />
          </div>
        </div>
      </div>

      {/* Layer 4 — call to action */}
      <div className="hero-cta">
        <a href="#story" className="hero-begin-btn">
          <span>Explore Our Story</span>
          <Chevron className="chev-down" />
        </a>
      </div>

      {/* Layer 5 — corner roses & wave edge */}
      <Rose width={150} left={-52} bottom={-40} rotate={20} zIndex={7} priority />
      <Rose width={138} right={-50} bottom={-30} rotate={-18} flip zIndex={7} delay={1.5} priority />
      <svg className="hero-wave" viewBox="0 0 430 70" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="wave-edge" x1="0" x2="1">
            <stop offset="0" stopColor="#f6d590" stopOpacity="0" />
            <stop offset="0.5" stopColor="#f6d590" stopOpacity="0.45" />
            <stop offset="1" stopColor="#f6d590" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 70V40C70 24 140 10 215 10s150 14 215 30v30z" fill="#1c2946" />
        <path d="M0 40C70 24 140 10 215 10s150 14 215 30" fill="none" stroke="url(#wave-edge)" strokeWidth="1" />
      </svg>
    </header>
  );
}
