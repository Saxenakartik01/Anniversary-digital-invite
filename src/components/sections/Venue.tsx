"use client";

import Sparkles from "@/components/decor/Sparkles";
import { Calendar, Corner, Pin, Swash } from "@/components/decor/Ornaments";
import { u } from "@/components/decor/units";
import { DarkLinkButton } from "@/components/ui/Buttons";
import Reveal, { useOffscreenPause } from "@/components/ui/Reveal";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("The Royal Paradise, 123 Celebration Avenue, New Delhi 110001");

export default function Venue() {
  const sectionRef = useOffscreenPause<HTMLElement>();
  return (
    <section id="venue" ref={sectionRef} className="venue" style={{ scrollMarginTop: u(20) }}>
      {/* Gazebo photograph */}
      <Reveal className="venue-img" style={{ position: "absolute" }}>
        <img
          src="/images/venue-gazebo.webp"
          srcSet="/images/venue-gazebo-sm.webp 640w, /images/venue-gazebo.webp 1024w"
          sizes="(max-width: 600px) 142vw, 610px"
          alt="Beach gazebo with white drapes, roses and candle lanterns at sunset"
          width={1024}
          height={682}
          loading="lazy"
          decoding="async"
        />
      </Reveal>
      <div className="venue-shade" aria-hidden />
      <Sparkles count={10} seed={5} band={[20, 80]} />

      {/* Heading */}
      <Reveal className="venue-head" style={{ position: "absolute" }}>
        <div className="sec-head">
          <Swash className="swash" />
          <h2 className="script sec-title glow-gold" style={{ margin: 0 }}>
            The Venue
          </h2>
          <Swash className="swash r" />
        </div>
        <p className="venue-sub" style={{ marginBottom: 0 }}>
          Let&apos;s celebrate this special day together!
        </p>
      </Reveal>

      {/* Details card */}
      <Reveal className="venue-card" delay={0.15} style={{ position: "absolute" }}>
        <Corner className="corner tl" />
        <Corner className="corner tr" />
        <Corner className="corner bl" />
        <Corner className="corner br" />
        <Pin className="vc-pin" />
        <div className="vc-name">The Royal Paradise</div>
        <div className="vc-addr">
          123 Celebration Avenue,
          <br />
          New Delhi – 110001
        </div>
        <div className="vc-rule" aria-hidden />
        <div className="vc-date">
          <Calendar />
          <div>
            Saturday, November 14th
            <br />
            6:30 PM Onwards
          </div>
        </div>
        <div className="vc-btn">
          <DarkLinkButton href={MAP_URL} target="_blank" rel="noopener noreferrer">
            <Pin className="ico" />
            View on Map
          </DarkLinkButton>
        </div>
      </Reveal>
    </section>
  );
}
