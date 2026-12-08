"use client";

import { useCallback, useState, useSyncExternalStore, type FormEvent } from "react";
import HeartGiftBox from "@/components/decor/HeartGiftBox";
import LoveHeart from "@/components/decor/LoveHeart";
import Rose from "@/components/decor/Rose";
import Sparkles from "@/components/decor/Sparkles";
import { HeartSolid, Swash } from "@/components/decor/Ornaments";
import { u } from "@/components/decor/units";
import { GoldButton } from "@/components/ui/Buttons";
import Modal from "@/components/ui/Modal";
import Reveal, { useOffscreenPause } from "@/components/ui/Reveal";

type RsvpEntry = {
  id: string;
  name: string;
  attending: boolean;
  guests: number;
  wishes?: string;
  createdAt: string;
};

type Stats = { responses: number; attending: number };

const ENTRIES_KEY = "anniv-rsvp-entries";
const LAST_NAME_KEY = "anniv-rsvp";
const EMPTY_RAW = "[]";
const listeners = new Set<() => void>();

function notifyStorage() {
  listeners.forEach((cb) => cb());
}

function subscribeStorage(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === ENTRIES_KEY || e.key === LAST_NAME_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getEntriesSnapshot(): string {
  try {
    return localStorage.getItem(ENTRIES_KEY) ?? EMPTY_RAW;
  } catch {
    return EMPTY_RAW;
  }
}

function getLastNameSnapshot(): string | null {
  try {
    return localStorage.getItem(LAST_NAME_KEY);
  } catch {
    return null;
  }
}

function parseEntries(raw: string): RsvpEntry[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" &&
          item !== null &&
          typeof item.id === "string" &&
          typeof item.name === "string" &&
          typeof item.attending === "boolean" &&
          typeof item.createdAt === "string",
      )
      .map((item) => ({
        id: item.id as string,
        name: item.name as string,
        attending: item.attending as boolean,
        guests:
          typeof item.guests === "number"
            ? item.guests
            : item.attending
              ? item.plusOne
                ? 2
                : 1
              : 0,
        ...(typeof item.wishes === "string" && item.wishes ? { wishes: item.wishes } : {}),
        createdAt: item.createdAt as string,
      }));
  } catch {
    return [];
  }
}

function writeEntries(entries: RsvpEntry[]): void {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

function computeStats(entries: RsvpEntry[]): Stats {
  return {
    responses: entries.length,
    attending: entries.reduce((sum, e) => sum + (e.attending ? Math.max(1, e.guests) : 0), 0),
  };
}

export default function Rsvp() {
  const sectionRef = useOffscreenPause<HTMLElement>();
  const [open, setOpen] = useState(false);
  const [boxOpening, setBoxOpening] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  const rawEntries = useSyncExternalStore(subscribeStorage, getEntriesSnapshot, () => EMPTY_RAW);
  const storedLastName = useSyncExternalStore(subscribeStorage, getLastNameSnapshot, () => null);
  const entries = parseEntries(rawEntries);
  const stats = computeStats(entries);
  const doneName = storedLastName || entries[0]?.name || null;

  // form
  const [name, setName] = useState("");
  const [willAttend, setWillAttend] = useState(true);
  const [guests, setGuests] = useState("1");
  const [wishes, setWishes] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const openForm = () => {
    if (boxOpening) return;
    setWillAttend(true);
    setGuests("1");
    setError("");
    setSuccess(false);
    setBoxOpening(true);
    window.setTimeout(() => {
      setOpen(true);
    }, 420);
  };
  const close = useCallback(() => {
    setOpen(false);
    setBoxOpening(false);
  }, []);
  const closeList = useCallback(() => setListOpen(false), []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Please tell us your name (at least 2 characters).");
      return;
    }

    const parsedGuests = Number.parseInt(guests, 10);
    if (willAttend && (!Number.isFinite(parsedGuests) || parsedGuests < 1 || parsedGuests > 20)) {
      setError("Please enter a valid number of guests (1–20).");
      return;
    }

    const guestCount = willAttend ? parsedGuests : 0;
    const trimmedWishes = wishes.trim().slice(0, 1000);

    setSending(true);
    try {
      const entry: RsvpEntry = {
        id: typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: trimmedName.slice(0, 120),
        attending: willAttend,
        guests: guestCount,
        ...(trimmedWishes ? { wishes: trimmedWishes } : {}),
        createdAt: new Date().toISOString(),
      };

      const nextEntries = [entry, ...parseEntries(getEntriesSnapshot())];
      writeEntries(nextEntries);
      localStorage.setItem(LAST_NAME_KEY, entry.name);
      notifyStorage();

      setSuccess(true);
      setName("");
      setGuests("1");
      setWishes("");
    } catch {
      setError("Could not save your RSVP in this browser. Please check storage permissions and try again.");
    } finally {
      setSending(false);
    }
  };

  const removeEntry = (id: string) => {
    try {
      const next = parseEntries(getEntriesSnapshot()).filter((item) => item.id !== id);
      writeEntries(next);
      if (next.length === 0) {
        localStorage.removeItem(LAST_NAME_KEY);
      }
      notifyStorage();
    } catch {
      // ignore storage errors on delete
    }
  };

  const status = doneName
    ? `Thank you, ${doneName.split(" ")[0]} — your RSVP is received ♡`
    : stats && stats.attending > 0
      ? `${stats.attending} ${stats.attending === 1 ? "guest has" : "guests have"} already confirmed`
      : "\u00a0";

  return (
    <section id="rsvp" ref={sectionRef} className="rsvp" style={{ scrollMarginTop: u(10) }}>
      <div className="rsvp-bg" aria-hidden>
        <img
          src="/images/beach-dusk.webp"
          srcSet="/images/beach-dusk-sm.webp 480w, /images/beach-dusk.webp 682w"
          sizes="(max-width: 600px) 100vw, 430px"
          alt=""
          width={682}
          height={1024}
          loading="lazy"
          decoding="async"
        />
      </div>
      <Sparkles count={12} seed={91} band={[60, 95]} />

      {/* Decor — bottom corner roses */}
      <Rose width={140} left={-72} bottom={-70} rotate={-12} delay={2.2} zIndex={8} />
      <Rose width={150} right={-84} bottom={-80} rotate={14} flip delay={3} zIndex={8} />

      <div className="rsvp-content">
        <Reveal>
          <div className="sec-head">
            <Swash className="swash" />
            <h2 className="script sec-title glow-gold" style={{ margin: 0 }}>
              RSVP
            </h2>
            <Swash className="swash r" />
          </div>
          <p className="rsvp-sub" style={{ marginBottom: 0 }}>
            Your presence will make our celebration even more special!
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <HeartGiftBox opening={boxOpening} onOpen={openForm} />
          <p className="rsvp-status" aria-live="polite" style={{ marginBottom: 0 }}>
            {status}
          </p>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={() => setListOpen(true)}
              style={{
                marginTop: u(6),
                background: "transparent",
                border: "none",
                color: "#f6d590",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
                cursor: "pointer",
                fontSize: u(12),
                opacity: 0.9,
              }}
            >
              View Saved RSVPs ({entries.length})
            </button>
          )}
        </Reveal>

        <Reveal delay={0.2}>
          <div className="script with-love glow-cream">
            With Love <LoveHeart size={22} />
          </div>
          <div className="script names">
            <span className="gold-text">Harry &amp; Olivia</span>
          </div>
          <p className="rsvp-note">Forever &amp; Always · November 14th</p>
        </Reveal>

        <div className="credit-wrap">
          <a
            href="https://patrikastudio.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="credit-patch"
          >
            Designed by PatrikaStudio
          </a>
        </div>
      </div>

      <Modal open={open} onClose={close} label="RSVP form">
        {success ? (
          <div className="success">
            <HeartSolid className="big-heart" />
            <h3 className="gold-text">Thank You!</h3>
            <p className="lead">
              {willAttend
                ? `We can't wait to celebrate with you, ${(doneName || "").split(" ")[0]}!`
                : `We'll miss you, ${(doneName || "").split(" ")[0]} — thank you for letting us know.`}
            </p>
            <p className="story-meta" style={{ marginTop: 0 }}>
              Saturday, November 14th · 6:30 PM
            </p>
            <GoldButton className="submit" onClick={close} style={{ marginTop: 18 }}>
              Close
            </GoldButton>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h3 className="gold-text" style={{ paddingTop: 6 }}>
              RSVP
            </h3>
            <p className="lead">Kindly respond by November 1st</p>
            <div className="sheet-rule" aria-hidden />

            <div className="seg" role="group" aria-label="Attendance">
              <button type="button" aria-pressed={willAttend} onClick={() => setWillAttend(true)}>
                Joyfully Accept
              </button>
              <button type="button" aria-pressed={!willAttend} onClick={() => setWillAttend(false)}>
                Regretfully Decline
              </button>
            </div>

            <label className="field">
              <span>Your Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" maxLength={120} required />
            </label>
            <label className="field">
              <span>Number of Guests</span>
              <input type="number" min={1} max={20} inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value)} placeholder="1" required />
            </label>

            <label className="field">
              <span>Wishes for the Couple</span>
              <textarea rows={3} value={wishes} onChange={(e) => setWishes(e.target.value)} placeholder="Share a wish or a memory…" maxLength={1000} />
            </label>

            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn-gold submit" disabled={sending}>
              {sending ? "Saving…" : "Send RSVP"}
            </button>
          </form>
        )}
      </Modal>

      <Modal open={listOpen} onClose={closeList} label="Saved RSVPs">
        <h3 className="gold-text" style={{ paddingTop: 6 }}>
          Saved RSVPs
        </h3>
        <p className="lead">
          {stats ? `${stats.responses} ${stats.responses === 1 ? "response" : "responses"} · ${stats.attending} attending` : ""}
        </p>
        <div className="sheet-rule" aria-hidden />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxHeight: "55vh", overflowY: "auto", marginTop: 12 }}>
          {entries.length === 0 ? (
            <p style={{ textAlign: "center", opacity: 0.8, margin: "16px 0" }}>No RSVPs saved yet.</p>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                style={{
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(240, 200, 122, 0.28)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <strong style={{ color: "#fff4d6", fontSize: 16 }}>{entry.name}</strong>
                  <span
                    style={{
                      fontSize: 12,
                      padding: "2px 8px",
                      borderRadius: 999,
                      background: entry.attending ? "rgba(246, 213, 144, 0.18)" : "rgba(255, 130, 130, 0.15)",
                      color: entry.attending ? "#f6d590" : "#ffb4b4",
                      border: `1px solid ${entry.attending ? "rgba(246, 213, 144, 0.45)" : "rgba(255, 130, 130, 0.35)"}`,
                    }}
                  >
                    {entry.attending ? `Attending (${entry.guests})` : "Declined"}
                  </span>
                </div>
                {entry.wishes && (
                  <p style={{ fontSize: 14, color: "#fbefd8", fontStyle: "italic", margin: "6px 0 0" }}>
                    &ldquo;{entry.wishes}&rdquo;
                  </p>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, fontSize: 11, opacity: 0.7 }}>
                  <span>{new Date(entry.createdAt).toLocaleString()}</span>
                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#ffb4b4",
                      cursor: "pointer",
                      textDecoration: "underline",
                      padding: 0,
                      fontSize: 11,
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <GoldButton className="submit" onClick={closeList} style={{ marginTop: 16 }}>
          Close
        </GoldButton>
      </Modal>
    </section>
  );
}
