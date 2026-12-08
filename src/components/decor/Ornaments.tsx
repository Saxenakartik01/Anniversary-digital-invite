import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export const HEART_PATH =
  "M12 20.6s-7.4-4.5-9.5-9C1 8.3 2.8 4.8 6.3 4.4c2.1-.2 3.9 1 5.7 3.1 1.8-2.1 3.6-3.3 5.7-3.1 3.5.4 5.3 3.9 3.8 7.2-2.1 4.5-9.5 9-9.5 9z";

export function HeartOutline(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" aria-hidden {...props}>
      <path d={HEART_PATH} />
    </svg>
  );
}

export function HeartFilled(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <defs>
        <linearGradient id="hf-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2c9" />
          <stop offset="0.55" stopColor="#f5c86f" />
          <stop offset="1" stopColor="#c88a36" />
        </linearGradient>
      </defs>
      <path d={HEART_PATH} fill="url(#hf-g)" stroke="#fff0c4" strokeWidth={0.6} />
    </svg>
  );
}

export function HeartSolid(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d={HEART_PATH} />
    </svg>
  );
}

/** Two interlocking hearts with a trailing swash — used beside the nav logo. */
export function DoubleHeart(props: P) {
  return (
    <svg viewBox="0 0 52 22" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden {...props}>
      <path d={HEART_PATH} transform="translate(1 0.5) scale(0.82)" strokeWidth={1.5} />
      <path d={HEART_PATH} transform="translate(11 2) scale(0.78)" strokeWidth={1.5} />
      <path d="M29 15c5 3 9 -1 13 -2s7 0 10 1" strokeWidth={0.9} />
    </svg>
  );
}

/** Thin flourish lines with a center heart (under "Together Forever"). */
export function HeroDivider(props: P) {
  return (
    <svg viewBox="0 0 230 30" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden {...props}>
      <path d="M12 19c26-1 52-3 78-2 6 0 10 1 12 3" strokeWidth={0.9} />
      <path d="M90 17c3-4 8-4 9 -1" strokeWidth={0.8} />
      <path d={HEART_PATH} transform="translate(103 2) scale(1.04)" strokeWidth={1.4} />
      <path d="M218 19c-26-1-52-3-78-2-6 0-10 1-12 3" strokeWidth={0.9} />
      <path d="M140 17c-3-4-8-4-9 -1" strokeWidth={0.8} />
      <circle cx="9" cy="19" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="221" cy="19" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Long rule with arrow tips pointing to a glowing heart (under "Celebration"). */
export function HeroDivider2(props: P) {
  return (
    <svg viewBox="0 0 270 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 12h104" strokeWidth={0.9} />
      <path d="M104 8l5 4-5 4M110 9l3 3-3 3" strokeWidth={0.9} />
      <path d={HEART_PATH} transform="translate(123 0) scale(1.0)" strokeWidth={1.5} />
      <path d="M266 12H162" strokeWidth={0.9} />
      <path d="M166 8l-5 4 5 4M160 9l-3 3 3 3" strokeWidth={0.9} />
    </svg>
  );
}

/** Small heart + swirling tail used on either side of section titles. */
export function Swash(props: P) {
  return (
    <svg viewBox="0 0 58 20" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden {...props}>
      <path d={HEART_PATH} transform="translate(0 3) scale(0.52)" strokeWidth={2.2} />
      <path d="M13 12c4 3 7 2 10 -1s6 -4 9 -1 7 3 11 1 9 -2 15 -1" strokeWidth={1} />
    </svg>
  );
}

/** Ornate pointed cap placed at each end of the pill buttons. */
export function BtnCap(props: P) {
  return (
    <svg viewBox="0 0 16 26" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M15 13L8 5 3 13l5 8z" strokeWidth={1.2} />
      <path d="M8 9l-2 4 2 4" strokeWidth={0.9} />
      <circle cx="1.6" cy="13" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Filigree corner for the venue card. */
export function Corner(props: P) {
  return (
    <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden {...props}>
      <path d="M3 24V9c0-4 2-6 6-6h15" strokeWidth={1.1} />
      <path d="M7 20c0-7 4-12 12-13" strokeWidth={0.8} />
      <path d="M9 9c2-1 4 0 3 2s-4 1-3-2z" strokeWidth={0.8} />
      <circle cx="4.5" cy="4.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Chevron(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M9 4l8 8-8 8" />
    </svg>
  );
}

export function Pin(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z" />
    </svg>
  );
}

export function Calendar(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <g fill="currentColor" stroke="none">
        <rect x="7" y="12" width="2" height="2" /><rect x="11" y="12" width="2" height="2" /><rect x="15" y="12" width="2" height="2" />
        <rect x="7" y="16" width="2" height="2" /><rect x="11" y="16" width="2" height="2" />
      </g>
    </svg>
  );
}

export function Person(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <circle cx="12" cy="7.5" r="4.5" />
      <path d="M3.5 21c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8z" />
    </svg>
  );
}

export function People(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <circle cx="9" cy="7.5" r="3.8" />
      <circle cx="16.8" cy="8.5" r="3.1" />
      <path d="M1.5 20.5c0-4 3.3-7 7.5-7s7.5 3 7.5 7z" />
      <path d="M17.5 20.5c0-2.6-1-4.9-2.7-6.4.6-.2 1.3-.3 2-.3 3.4 0 5.7 2.6 5.7 6.7z" />
    </svg>
  );
}

export function Check(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export function Petal(props: P & { tone?: string }) {
  const { tone = "#c3142c", ...rest } = props;
  return (
    <svg viewBox="0 0 20 20" aria-hidden {...rest}>
      <path d="M10 1c5.5 3 8.5 9.5 0 18C1.5 10.5 4.5 4 10 1z" fill={tone} />
      <path d="M10 3c3 2.5 4.5 7 0 13" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={0.8} />
    </svg>
  );
}
