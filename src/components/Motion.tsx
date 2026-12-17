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

/** The 정아인 → Ein Jeong film at the top of the site. Plays when it comes into view. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      const v = ref.current;
      if (!v) return;
      if (e.isIntersecting) {
        if (v.ended || v.currentTime === 0) v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className={`hero-video reveal ${inView ? "is-in" : ""}`}>
      <video ref={ref} src="/intro.mp4" poster="/intro-end.jpg" muted playsInline preload="auto" aria-label="Animation: 정아인 turns into Ein Jeong" />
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

/** Black-and-white logo flicker that plays once the laptop is fully open, then reveals the site. */
export function LogoFlicker({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    // 0-5: hard black/white flicker; 6: soft glow; 7: fade away
    const times = [0, 110, 200, 300, 380, 470, 560, 1250, 1650];
    const ids = times.map((t, i) => setTimeout(() => (i < 8 ? setStep(i) : onDone()), t));
    return () => ids.forEach(clearTimeout);
  }, [onDone]);
  const phase = step <= 5 ? (step % 2 === 0 ? "dark" : "light") : step === 6 ? "glow" : "out";
  return (
    <div className={`flicker is-${phase}`} aria-hidden="true">
      <span className="logo flicker-logo" />
    </div>
  );
}
