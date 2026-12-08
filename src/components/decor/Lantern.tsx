import { placeStyle, u, type Place } from "./units";

type LanternProps = Place & { width: number; delay?: number; zIndex?: number };

/** Moroccan candle lantern with flickering glow and a wet-sand reflection. */
export default function Lantern({ width, delay = 0, zIndex, ...place }: LanternProps) {
  return (
    <div className="lantern" style={{ ...placeStyle(place), width: u(width), zIndex }} aria-hidden>
      <span className="lantern-glow" style={{ animationDelay: `${delay}s` }} />
      <img
        src="/images/lantern.webp"
        srcSet="/images/lantern-sm.webp 320w, /images/lantern.webp 480w"
        sizes="106px"
        alt=""
        width={480}
        height={720}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <span className="lantern-reflect" style={{ animationDelay: `${delay + 0.4}s` }} />
    </div>
  );
}
