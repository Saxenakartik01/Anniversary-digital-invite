"use client";

import { useCallback, useRef, useState } from "react";
import Butterfly from "@/components/decor/Butterfly";
import Fireflies from "@/components/decor/Fireflies";
import Rose from "@/components/decor/Rose";
import Sparkles from "@/components/decor/Sparkles";
import { Chevron, HeartFilled, Swash } from "@/components/decor/Ornaments";
import { u } from "@/components/decor/units";
import Modal from "@/components/ui/Modal";
import { GoldButton } from "@/components/ui/Buttons";
import Reveal, { useInView, useOffscreenPause } from "@/components/ui/Reveal";

const STORIES = [
  {
    title: "First Meeting",
    desc: ["A new chapter", "began..."],
    img: "/images/journey-1.webp",
    imgSm: "/images/journey-1-sm.webp",
    w: 1024,
    h: 1024,
    when: "Summer · 2016",
    story:
      "A quiet evening by the sea, two strangers and one golden sunset. We talked until the stars came out — and somehow, a new chapter of our lives quietly began.",
  },
  {
    title: "Growing Together",
    desc: ["Through every", "high and low..."],
    img: "/images/journey-2.webp",
    imgSm: "/images/journey-2-sm.webp",
    w: 960,
    h: 720,
    when: "2017 – 2019",
    story:
      "Long drives, late-night talks, small fights and bigger hugs. Through every high and every low we learned that love is a choice we make together, every single day.",
  },
  {
    title: "Making Memories",
    desc: ["Creating moments", "that last forever..."],
    img: "/images/journey-3.webp",
    imgSm: "/images/journey-3-sm.webp",
    w: 960,
    h: 720,
    when: "2020 – 2023",
    story:
      "Barefoot walks along new shorelines, laughter in foreign cities and quiet Sunday mornings — a lifetime of little moments woven into one beautiful story.",
  },
  {
    title: "And Today...",
    desc: ["Stronger than ever!"],
    img: "/images/journey-4.webp",
    imgSm: "/images/journey-4-sm.webp",
    w: 960,
    h: 720,
    when: "November 14th",
    story:
      "Here we are — stronger than ever, more in love than the day we met. Tonight we celebrate our journey, and we would love for you to be part of it.",
  },
];

export default function Journey() {
  const sectionRef = useOffscreenPause<HTMLElement>();
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [active, setActive] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const close = useCallback(() => setActive(null), []);

  const go = (d: number) => setActive((a) => (a === null ? a : (a + d + STORIES.length) % STORIES.length));
  const s = active !== null ? STORIES[active] : null;

  return (
    <section id="story" ref={sectionRef} className="journey" style={{ scrollMarginTop: u(30) }}>
      <div className="journey-bg" aria-hidden>
        <img
          src="/images/sky-twilight.webp"
          srcSet="/images/sky-twilight-sm.webp 640w, /images/sky-twilight.webp 1024w"
          sizes="(max-width: 600px) 100vw, 430px"
          alt=""
          width={1024}
          height={575}
          loading="lazy"
          decoding="async"
        />
      </div>
      <Fireflies count={16} seed={41} />
      <Sparkles count={12} seed={23} band={[12, 88]} />
      <Rose width={92} left={8} bottom={10} rotate={12} zIndex={3} />
      <Rose width={92} right={8} bottom={10} rotate={-12} flip zIndex={3} delay={1.4} />
      <Butterfly />

      <div className="journey-inner">
        <Reveal>
          <div className="sec-head">
            <Swash className="swash" />
            <h2 className="script sec-title glow-gold" style={{ margin: 0 }}>
              Our Journey
            </h2>
            <Swash className="swash r" />
          </div>
          <p className="sec-sub" style={{ marginBottom: 0 }}>
            A beautiful journey of love, laughter &amp; togetherness
          </p>
        </Reveal>

        <div ref={ref} className={`timeline ${inView ? "in" : ""}`}>
          <span className="tl-line" aria-hidden />
          {[1, 2, 3].map((k) => (
            <HeartFilled
              key={k}
              className="tl-heart"
              style={{ top: `${(k / 4) * 100}%`, transitionDelay: `${0.5 + k * 0.35}s` }}
            />
          ))}
          {STORIES.map((st, i) => (
            <div key={st.title} className="tl-item" style={{ transitionDelay: `${0.2 + i * 0.25}s` }}>
              <button
                type="button"
                className="tl-circle"
                onClick={() => setActive(i)}
                aria-label={`${st.title} — read our story`}
              >
                <img
                  src={st.imgSm}
                  srcSet={`${st.imgSm} 480w, ${st.img} ${st.w}w`}
                  sizes="90px"
                  alt=""
                  width={st.w}
                  height={st.h}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <span className="tl-text">
                <span className="tl-when">{st.when}</span>
                <span className="script tl-title glow-gold">{st.title}</span>
                <span className="tl-desc">{st.desc.join(" ")}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="tl-hint" style={{ marginBottom: 0 }}>
          Tap a memory to relive the moment
        </p>
      </div>

      <Modal open={s !== null} onClose={close} label="Our story">
        {s && active !== null && (
          <div
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <h3 className="gold-text" style={{ paddingTop: 6 }}>
              {s.title}
            </h3>
            <p className="story-meta">{s.when}</p>
            <img
              key={s.img}
              src={s.img}
              srcSet={`${s.imgSm} 480w, ${s.img} ${s.w}w`}
              sizes="(max-width: 600px) 92vw, 386px"
              alt={s.title}
              width={s.w}
              height={s.h}
              decoding="async"
              className="story-img"
              style={{ marginTop: 12, animation: "fadeIn .5s ease" }}
            />
            <p className="story-text">{s.story}</p>
            <div className="dots" aria-hidden>
              {STORIES.map((_, i) => (
                <span key={i} className={i === active ? "on" : ""} />
              ))}
            </div>
            <div className="story-nav">
              <GoldButton onClick={() => go(-1)} aria-label="Previous memory">
                <Chevron width={14} height={14} style={{ transform: "scaleX(-1)" }} /> Previous
              </GoldButton>
              <GoldButton onClick={() => go(1)} aria-label="Next memory">
                Next <Chevron width={14} height={14} />
              </GoldButton>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
