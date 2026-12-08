"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const CLOSE_MS = 280;

export default function Modal({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [renderOpen, setRenderOpen] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setRenderOpen(true);
      setClosing(false);
      return;
    }
    if (!renderOpen) return;
    setClosing(true);
    const id = window.setTimeout(() => {
      setRenderOpen(false);
      setClosing(false);
    }, CLOSE_MS);
    return () => window.clearTimeout(id);
  }, [open, renderOpen]);

  useEffect(() => {
    if (!renderOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [renderOpen, onClose]);

  if (!mounted || !renderOpen) return null;
  return createPortal(
    <div className={`modal-root${closing ? " closing" : ""}`} onClick={onClose} role="presentation">
      <div
        className={`sheet${closing ? " closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
