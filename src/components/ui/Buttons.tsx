import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { BtnCap } from "@/components/decor/Ornaments";

/** Dark espresso pill with glowing gold rim and ornate end caps (Swipe to Begin / View on Map). */
export function DarkLinkButton({ children, className = "", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  return (
    <a className={`btn-dark ${className}`} {...rest}>
      <BtnCap className="btn-cap l" />
      {children}
      <BtnCap className="btn-cap r" />
    </a>
  );
}

/** Cream-to-amber gold pill (RSVP pills & RSVP Now). */
export function GoldButton({ children, className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button type="button" className={`btn-gold ${className}`} {...rest}>
      {children}
    </button>
  );
}
