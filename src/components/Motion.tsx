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

/** After the laptop opens: the EJ mark flickers black and white, the screen goes black,
 *  then the black screen closes down onto the video's frame and the film plays. */
export function LogoFlicker({ onPrepare, onDone }: { onPrepare: () => void; onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [inset, setInset] = useState<string | null>(null);
  useEffect(() => {
    const at = (ms: number, fn: () => void) => setTimeout(fn, ms);
    const ids = [
      // hard black/white flicker
      ...[110, 200, 300, 380, 470].map((t, i) => at(t, () => setStep(i + 1))),
      // logo gone, solid black
      at(560, () => setStep(6)),
      // put the site in place behind the black, then shrink onto the video frame
      at(780, () => {
        onPrepare();
        requestAnimationFrame(() => {
          const v = document.querySelector("[data-hero-video]");
          if (!v) return;
          const r = v.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          setInset(`${r.top}px ${vw - r.right}px ${vh - r.bottom}px ${r.left}px`);
        });
      }),
      at(1580, () => {
        window.dispatchEvent(new Event("ej:intro-play"));
        onDone();
      }),
    ];
    return () => ids.forEach(clearTimeout);
  }, [onPrepare, onDone]);
  const phase = step >= 6 ? "black" : step % 2 === 0 ? "dark" : "light";
  return (
    <div
      className={`flicker is-${phase} ${inset ? "is-shrinking" : ""}`}
      style={{ clipPath: `inset(${inset ?? "0px 0px 0px 0px"})` }}
      aria-hidden="true"
    >
      <span className="logo flicker-logo" />
    </div>
  );
}
