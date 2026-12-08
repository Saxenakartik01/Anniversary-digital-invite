"use client";

import { useEffect, useRef, useState } from "react";

// Gentle romantic harp/pad progression (Hz): Cmaj9 -> Am9 -> Fmaj7 -> G6
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33],
  [220.0, 261.63, 329.63, 392.0, 493.88],
  [174.61, 220.0, 261.63, 329.63, 440.0],
  [196.0, 246.94, 293.66, 329.63, 440.0],
];

/** Floating round music toggle button with warm Web Audio ambient chime synthesis. */
export default function MusicButton() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const stopAudio = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (ctx && master) {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      } catch {}
    }
  };

  const playNote = (ctx: AudioContext, dest: AudioNode, freq: number, start: number, dur: number, vol: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  };

  const scheduleBar = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;

    const chord = CHORDS[stepRef.current % CHORDS.length];
    stepRef.current += 1;
    const now = ctx.currentTime + 0.04;

    chord.forEach((freq, idx) => {
      playNote(ctx, master, freq, now + idx * 0.42, 3.6, 0.09);
    });
    // Soft octave shimmer
    playNote(ctx, master, chord[2] * 2, now + 1.85, 2.8, 0.045);
  };

  const toggle = async () => {
    if (playing) {
      stopAudio();
      setPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterRef.current = master;
      }
      const ctx = ctxRef.current;
      const master = masterRef.current!;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.7, ctx.currentTime, 0.25);

      scheduleBar();
      timerRef.current = window.setInterval(scheduleBar, 3800);
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      type="button"
      className={`music-fab${playing ? " playing" : ""}`}
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
      title={playing ? "Pause music" : "Play romantic music"}
    >
      {playing ? (
        <span className="music-bars" aria-hidden>
          <span />
          <span />
          <span />
        </span>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M9 18V6l10-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="16.5" cy="16" r="2.5" />
        </svg>
      )}
    </button>
  );
}

