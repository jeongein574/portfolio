"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/photos";
import { Reveal } from "./Motion";

// Where each photo sits (left %, top %, width %), and how fast it drifts on scroll.
const SPOTS = [
  { l: 4, t: 2, w: 22, s: 0.12 },
  { l: 58, t: 0, w: 28, s: -0.08 },
  { l: 32, t: 14, w: 18, s: 0.2 },
  { l: 76, t: 22, w: 18, s: 0.1 },
  { l: 10, t: 34, w: 26, s: -0.12 },
  { l: 46, t: 40, w: 22, s: 0.16 },
  { l: 72, t: 52, w: 24, s: -0.06 },
  { l: 24, t: 60, w: 18, s: 0.1 },
  { l: 50, t: 70, w: 16, s: -0.14 },
  { l: 6, t: 74, w: 20, s: 0.06 },
  { l: 78, t: 80, w: 16, s: 0.18 },
  { l: 36, t: 84, w: 22, s: -0.1 },
];

export default function FloatingGallery({ photos, profile }: { photos: GalleryPhoto[]; profile: string }) {
  const box = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2 - window.innerHeight / 2;
      items.current.forEach((a, i) => {
        if (!a) return;
        // gentle drift, capped so photos never wander out of the section
        const y = Math.max(-90, Math.min(90, -mid * SPOTS[i % SPOTS.length].s * 0.35));
        a.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const rows = Math.ceil(photos.length / SPOTS.length);
  return (
    <div ref={box} className="floaty" style={{ height: `${Math.max(1, rows) * 130}vh` }}>
      {photos.map((p, i) => {
        const spot = SPOTS[i % SPOTS.length];
        const block = Math.floor(i / SPOTS.length);
        return (
          <a
            key={p.src}
            ref={(el) => {
              items.current[i] = el;
            }}
            href={p.post ?? profile}
            target="_blank"
            rel="noreferrer"
            className="floaty-item"
            style={{ left: `${spot.l}%`, top: `${(block * 100 + spot.t) / Math.max(1, rows)}%`, width: `${spot.w}%` }}
          >
            <Reveal>
              <Image src={p.src} alt={p.alt} width={900} height={1100} sizes="(max-width: 760px) 45vw, 28vw" />
            </Reveal>
            {(p.place || p.date) && <span className="floaty-cap">{[p.place, p.date].filter(Boolean).join(", ")}</span>}
          </a>
        );
      })}
    </div>
  );
}
