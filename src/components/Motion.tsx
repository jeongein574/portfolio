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
export function LogoFlicker({ onDone }: { onDone: () => void }) {
  // A soft, grainy flicker: film-like noise over the black screen while the
  // logo stutters a few times and fades out. No white flashes.
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    let raf = 0;
    if (c && ctx) {
      c.width = 240;
      c.height = Math.round((240 * window.innerHeight) / window.innerWidth);
      const img = ctx.createImageData(c.width, c.height);
      const draw = () => {
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = Math.random() * 255;
          d[i] = d[i + 1] = d[i + 2] = v;
          d[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        raf = requestAnimationFrame(draw);
      };
      draw();
    }
    const at = (ms: number, fn: () => void) => window.setTimeout(fn, ms);
    const ids = [
      ...[90, 170, 230, 330, 400, 520].map((t, i) => at(t, () => setStep(i + 1))),
      at(640, () => setStep(7)),
      at(900, onDone),
    ];
    return () => {
      cancelAnimationFrame(raf);
      ids.forEach(clearTimeout);
    };
  }, [onDone]);
  // logo brightness for each step: dips rather than flashes
  const logo = [1, 0.35, 0.85, 0.2, 0.7, 0.1, 0.45, 0][step];
  const jitter = [0, 2, -1, 3, -2, 1, 0, 0][step];
  return (
    <div className={`flicker ${step >= 7 ? "is-out" : ""}`} aria-hidden="true">
      <canvas ref={canvas} className="flicker-grain" />
      <span className="logo flicker-logo" style={{ opacity: logo, transform: `translateX(${jitter}px)` }} />
    </div>
  );
}
