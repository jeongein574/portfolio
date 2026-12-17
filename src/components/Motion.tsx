"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Media and blocks come into focus (blur to sharp) as they scroll into view. */
export function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "figure" | "section" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal ${inView ? "is-in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

declare global {
  interface Window {
    __ejIntroPending?: boolean;
  }
}

/** The 정아인 → Ein Jeong film at the top of the site.
 *  After the laptop transition it is started by the "ej:intro-play" event;
 *  otherwise it plays the first time it scrolls into view. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const play = () => {
      const v = ref.current;
      if (!v) return;
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    window.addEventListener("ej:intro-play", play);
    const el = box.current;
    const io = new IntersectionObserver(
      ([e]) => {
        const v = ref.current;
        if (!v || window.__ejIntroPending) return;
        if (e.isIntersecting) {
          if (v.paused && (v.currentTime === 0 || v.ended)) play();
        } else v.pause();
      },
      { threshold: 0.45 },
    );
    if (el) io.observe(el);
    return () => {
      window.removeEventListener("ej:intro-play", play);
      io.disconnect();
    };
  }, []);
  return (
    <div ref={box} className="hero-video" data-hero-video>
      <video ref={ref} src="/intro.mp4" muted playsInline preload="auto" aria-label="Animation: 정아인 turns into Ein Jeong" />
      <button
        className="hero-video-replay"
        onClick={() => {
          const v = ref.current;
          if (v) {
            v.currentTime = 0;
            v.play().catch(() => {});
          }
        }}
      >
        Replay
      </button>
    </div>
  );
}

/** After the laptop opens: the EJ mark flickers black and white, then the screen goes black. */
const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ&ÆŒÞabdefghjkqrß";
const FACES = [
  "Georgia, serif",
  "'Times New Roman', Times, serif",
  "Didot, 'Bodoni 72', 'Bodoni MT', serif",
  "Baskerville, 'Baskerville Old Face', serif",
  "Garamond, 'EB Garamond', serif",
  "'Hoefler Text', 'Palatino Linotype', Palatino, serif",
];
type Glyph = { ch: string; face: number; italic: boolean };
const rand = (locked?: string): Glyph => ({
  ch: locked ?? POOL[(Math.random() * POOL.length) | 0],
  face: (Math.random() * FACES.length) | 0,
  italic: Math.random() < 0.4,
});

export function LogoFlicker({ onDone }: { onDone: () => void }) {
  // The logo on the laptop screen breaks into a jumble of serif letters,
  // they settle on E and J, turn back into the EJ logo, and the screen goes black.
  const [glyphs, setGlyphs] = useState<[Glyph, Glyph]>(() => [rand(), rand()]);
  const [phase, setPhase] = useState<"jumble" | "logo" | "out">("jumble");
  useEffect(() => {
    const t0 = performance.now();
    const tick = window.setInterval(() => {
      const t = performance.now() - t0;
      setGlyphs(([a, b]) => [
        t > 430 ? { ch: "E", face: a.ch === "E" ? a.face : 0, italic: false } : rand(),
        t > 560 ? { ch: "J", face: b.ch === "J" ? b.face : 0, italic: false } : rand(),
      ]);
    }, 55);
    const ids = [
      window.setTimeout(() => window.clearInterval(tick), 620),
      window.setTimeout(() => setPhase("logo"), 760),
      window.setTimeout(() => setPhase("out"), 1180),
      window.setTimeout(onDone, 1450),
    ];
    return () => {
      window.clearInterval(tick);
      ids.forEach(clearTimeout);
    };
  }, [onDone]);
  return (
    <div className={`flicker is-${phase}`} aria-hidden="true">
      <span className="jumble">
        {glyphs.map((g, i) => (
          <span key={i} style={{ fontFamily: FACES[g.face], fontStyle: g.italic ? "italic" : "normal" }}>
            {g.ch}
          </span>
        ))}
      </span>
      <span className="logo flicker-logo" />
    </div>
  );
}
