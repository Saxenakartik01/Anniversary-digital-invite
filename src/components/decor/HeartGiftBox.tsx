"use client";

import type { CSSProperties } from "react";
import { HeartSolid } from "./Ornaments";

const HEART_D =
  "M60 104 C56 101 12 71 12 38 C12 20 26 8 42 8 C51 8 57 13 60 19 C63 13 69 8 78 8 C94 8 108 20 108 38 C108 71 64 101 60 104 Z";

type Props = {
  opening: boolean;
  onOpen: () => void;
};

const POP_SPARKS = [
  { dx: -34, dy: -44, rot: -22, delay: "0.02s" },
  { dx: -12, dy: -56, rot: -8, delay: "0.06s" },
  { dx: 14, dy: -54, rot: 12, delay: "0.04s" },
  { dx: 36, dy: -42, rot: 24, delay: "0.08s" },
  { dx: 0, dy: -66, rot: 0, delay: "0.1s" },
];

/** 3D crimson-and-gold heart-shaped gift box button with lid-opening animation. */
export default function HeartGiftBox({ opening, onOpen }: Props) {
  return (
    <div className="rsvp-gift-wrap">
      <button
        type="button"
        className={`gift-box-btn${opening ? " opening" : ""}`}
        onClick={onOpen}
        aria-label="Open RSVP heart gift box"
      >
        {/* Warm golden light beam rising when the box opens */}
        <span className="gift-glow-beam" aria-hidden />

        {/* Rising hearts when the lid opens */}
        {opening &&
          POP_SPARKS.map((s, i) => (
            <span
              key={i}
              className="gift-pop-heart"
              style={
                {
                  "--dx": `${s.dx}px`,
                  "--dy": `${s.dy}px`,
                  "--rot": `${s.rot}deg`,
                  animationDelay: s.delay,
                } as CSSProperties
              }
              aria-hidden
            >
              <HeartSolid width="100%" height="100%" />
            </span>
          ))}

        {/* Box base (3D lower depth + glowing gold interior) */}
        <svg className="gift-svg gift-base" viewBox="0 0 120 112" fill="none" aria-hidden>
          <defs>
            <linearGradient id="gb-base" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9d1025" />
              <stop offset="100%" stopColor="#5d0614" />
            </linearGradient>
            <radialGradient id="gb-inner" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="55%" stopColor="#f3b856" />
              <stop offset="100%" stopColor="#6b0a19" />
            </radialGradient>
          </defs>
          {/* 3D lower body wall */}
          <path d={HEART_D} transform="translate(0, 7)" fill="url(#gb-base)" stroke="#700918" strokeWidth="1.2" />
          {/* Golden inner cavity revealed as lid lifts */}
          <path d={HEART_D} fill="url(#gb-inner)" stroke="#f6d590" strokeWidth="1.5" />
        </svg>

        {/* Plush crimson heart lid + golden ribbon + script label */}
        <svg className="gift-svg gift-lid" viewBox="0 0 120 112" fill="none" aria-hidden>
          <defs>
            <linearGradient id="gb-lid" x1="0.15" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="#f03c55" />
              <stop offset="48%" stopColor="#c91832" />
              <stop offset="100%" stopColor="#88091c" />
            </linearGradient>
            <linearGradient id="gb-rib" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff4d6" />
              <stop offset="50%" stopColor="#f3c977" />
              <stop offset="100%" stopColor="#c48a34" />
            </linearGradient>
          </defs>
          {/* Heart lid */}
          <path d={HEART_D} fill="url(#gb-lid)" stroke="#f6d590" strokeWidth="1.4" />
          {/* Subtle top-left velvet highlight */}
          <path
            d="M20 38 C20 24 30 15 42 15 C48 15 53 18 56 23"
            stroke="rgba(255, 225, 225, 0.4)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Gold ribbon sash */}
          <path d="M55.5 18 L55.5 100 L64.5 100 L64.5 18 Z" fill="url(#gb-rib)" opacity="0.24" />
          <path d="M13 44 L107 44 L106 52 L14 52 Z" fill="url(#gb-rib)" opacity="0.22" />
          {/* Gold ribbon bow at top cleft */}
          <path d="M60 18 C52 7 39 10 42 19 C45 25 56 22 60 18 Z" fill="url(#gb-rib)" stroke="#8a5616" strokeWidth="0.7" />
          <path d="M60 18 C68 7 81 10 78 19 C75 25 64 22 60 18 Z" fill="url(#gb-rib)" stroke="#8a5616" strokeWidth="0.7" />
          <circle cx="60" cy="18.5" r="3.4" fill="#fff3d2" stroke="#9e671e" strokeWidth="0.8" />
        </svg>

        <span className="gift-label">
          <span className="gift-title">RSVP</span>
          <span className="gift-sub">Tap to Open</span>
        </span>
      </button>
    </div>
  );
}

