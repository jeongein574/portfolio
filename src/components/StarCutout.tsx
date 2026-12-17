"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** The portrait with little stars cut out of it (never over the face). The holes show
 *  black, and the cut-out pieces lie scattered over the writing, each showing exactly
 *  the part of the photo it was cut from. */

// star centres on the visible photo (0–1 across and down) and size as a share of its width;
// the face sits roughly in x 0.25–0.72, y 0.12–0.62, so nothing goes there
const STARS: [number, number, number][] = [
  [0.12, 0.1, 0.143],
  [0.85, 0.09, 0.13],
  [0.5, 0.05, 0.091],
  [0.88, 0.45, 0.117],
  [0.1, 0.5, 0.156],
  [0.84, 0.76, 0.143],
  [0.15, 0.85, 0.117],
  [0.55, 0.88, 0.104],
];

// a five-point star as a polygon (percentages of its box)
const STAR_POLY = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.42 : 1;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    pts.push(`${(50 + Math.cos(a) * r * 50).toFixed(1)}% ${(52 + Math.sin(a) * r * 50).toFixed(1)}%`);
  }
  return `polygon(${pts.join(", ")})`;
})();

// a small seeded random, so the pieces land in the same places every visit
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

type Box = { x: number; y: number; w: number; h: number };

export default function StarCutout({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<{ photo: Box; text: Box } | null>(null);

  const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
  useIso(() => {
    const measure = () => {
      const w = wrap.current?.getBoundingClientRect();
      const p = photo.current?.getBoundingClientRect();
      const t = text.current?.getBoundingClientRect();
      if (!w || !p || !t) return;
      setBoxes({
        photo: { x: p.left - w.left, y: p.top - w.top, w: p.width, h: p.height },
        text: { x: t.left - w.left, y: t.top - w.top, w: t.width, h: t.height },
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  // where each piece lands on the writing (kept apart from each other)
  const pieces = (() => {
    if (!boxes) return [];
    const { photo: P, text: T } = boxes;
    const rand = rng(7);
    const placed: { x: number; y: number; s: number }[] = [];
    for (const [, , sz] of STARS) {
      const s = sz * P.w;
      let best = { x: T.x, y: T.y, s };
      for (let tries = 0; tries < 40; tries++) {
        const x = T.x + rand() * Math.max(1, T.w - s);
        const y = T.y + rand() * Math.max(1, T.h - s);
        best = { x, y, s };
        if (placed.every((q) => Math.hypot(q.x - x, q.y - y) > (q.s + s) * 0.75)) break;
      }
      placed.push(best);
    }
    return placed;
  })();

  // the photo is 2:3 shown cropped to 4:5, centred; work out how it sits so pieces match
  const P = boxes?.photo;
  const imgH = P ? P.w * 1.5 : 0;
  const cropY = P ? (imgH - P.h) / 2 : 0;

  return (
    <div className="pad about-hero star-cut" ref={wrap}>
      <figure className="about-portrait" ref={photo}>
        <Image src={src} alt={alt} width={1100} height={1650} priority sizes="(max-width: 760px) 70vw, 30vw" />
        {P &&
          STARS.map(([u, v, sz], i) => (
            <span
              key={i}
              className="star-hole"
              style={{ left: u * P.w - (sz * P.w) / 2, top: v * P.h - (sz * P.w) / 2, width: sz * P.w, height: sz * P.w, clipPath: STAR_POLY }}
              aria-hidden="true"
            />
          ))}
      </figure>
      <div ref={text} className="star-text">
        {children}
      </div>
      {P &&
        pieces.map((q, i) => {
          const [u, v] = STARS[i];
          const s = q.s;
          return (
            <span
              key={i}
              className="star-piece"
              aria-hidden="true"
              style={{
                left: q.x,
                top: q.y,
                width: s,
                height: s,
                clipPath: STAR_POLY,
                backgroundImage: `url(${src})`,
                backgroundSize: `${P.w}px ${imgH}px`,
                backgroundPosition: `${-(u * P.w - s / 2)}px ${-(cropY + v * P.h - s / 2)}px`,
              }}
            />
          );
        })}
    </div>
  );
}
