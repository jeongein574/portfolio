"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** The portrait with little stars cut out of it (never over the face). The holes show
 *  black, and the cut-out pieces lie scattered over the writing, each showing exactly
 *  the part of the photo it was cut from. */

// a small seeded random, so the pieces land in the same places every visit
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

// where the stars are cut: random across the photo (same every visit), but never over
// the face, which sits roughly in x 0.25–0.72, y 0.12–0.6 of the visible photo
const FACE = { x0: 0.25, x1: 0.72, y0: 0.12, y1: 0.6 };
const STARS: [number, number, number][] = (() => {
  const rand = rng(11);
  const out: [number, number, number][] = [];
  let tries = 0;
  while (out.length < 9 && tries++ < 2000) {
    const sz = 0.07 + rand() * 0.08;
    const h = sz / 2;
    const u = h + rand() * (1 - 2 * h);
    const v = h * 0.8 + rand() * (1 - 1.6 * h);
    const vh = h * 0.8; // the photo is taller than wide, so a star is shorter in v
    const hitsFace = u + h > FACE.x0 && u - h < FACE.x1 && v + vh > FACE.y0 && v - vh < FACE.y1;
    const hitsStar = out.some(([a, b, c]) => Math.hypot(a - u, (b - v) * 0.8) < (c + sz) * 0.6);
    if (!hitsFace && !hitsStar) out.push([u, v, sz]);
  }
  return out;
})();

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
    // the empty space above the writing: from the top of the photo (or, when the writing
    // sits below the photo on a phone, from the photo's bottom) down to the first line
    const top = T.y > P.y + P.h ? P.y + P.h + 12 : P.y;
    const area = { x: T.x, y: top, w: T.w, h: Math.max(60, T.y - top - 16) };
    const placed: { x: number; y: number; s: number }[] = [];
    for (const [, , sz] of STARS) {
      const s = sz * P.w;
      let best = { x: T.x, y: T.y, s };
      for (let tries = 0; tries < 40; tries++) {
        const x = area.x + rand() * Math.max(1, area.w - s);
        const y = area.y + rand() * Math.max(1, area.h - s);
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
