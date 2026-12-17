"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/photos";

/** The photos standing around a slowly turning cylinder. Drag to spin it;
 *  each photo links to its post. */
export default function PhotoStrip({ photos }: { photos: Photo[] }) {
  const ring = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(260);

  useEffect(() => {
    const fit = () => setH(window.innerWidth < 760 ? 170 : window.innerWidth < 1100 ? 220 : 260);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Each photo takes an arc as wide as the photo, so the ring's size follows the photos.
  const GAP = h * 0.12;
  const widths = photos.map((p) => (p.w / p.h) * h);
  const total = widths.reduce((a, w) => a + w + GAP, 0);
  const R = total / (2 * Math.PI);
  let acc = 0;
  const angles = widths.map((w) => {
    const mid = acc + w / 2;
    acc += w + GAP;
    return (mid / total) * 360;
  });

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0;
    let vel = reduce ? 0 : -5; // degrees per second, right to left
    const cruise = vel;
    let dragging = false;
    let hover = false;
    let lastX = 0;
    let startX = 0;
    let lastT = 0;
    let raf = 0;
    let prev = performance.now();
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (t - prev) / 1000);
      prev = t;
      if (!dragging) {
        const target = hover ? 0 : cruise;
        vel += (target - vel) * Math.min(1, dt * 1.5);
        angle += vel * dt;
      }
      el.style.transform = `translateZ(${-R}px) rotateY(${angle}deg)`;
    };
    raf = requestAnimationFrame(loop);

    const stage = el.parentElement!;
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = startX = e.clientX;
      lastT = performance.now();
      
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const d = ((e.clientX - lastX) / (2 * Math.PI * R)) * 360 * 1.4;
      angle += d;
      vel = (d / Math.max(1, now - lastT)) * 1000;
      lastX = e.clientX;
      lastT = now;
    };
    // a drag shouldn't count as a click on a photo
    const click = (e: MouseEvent) => {
      if (Math.abs(e.clientX - startX) > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    stage.addEventListener("click", click, true);
    const up = () => {
      dragging = false;
    };
    const enter = () => (hover = true);
    const leave = () => (hover = false);
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("mouseenter", enter);
    stage.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("mouseenter", enter);
      stage.removeEventListener("mouseleave", leave);
      stage.removeEventListener("click", click, true);
    };
  }, [R]);

  return (
    <div className="cyl" style={{ height: h + 90 }}>
      <div className="cyl-ring" ref={ring}>
        {photos.map((p, i) => (
          <a
            key={p.file}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="cyl-card"
            draggable={false}
            style={{ width: widths[i], height: h, transform: `rotateY(${angles[i]}deg) translateZ(${R}px)` }}
          >
            <Image src={`/photos/${p.file}`} alt={p.label} width={p.w} height={p.h} sizes="320px" draggable={false} />
            <span>
              {String(i + 1).padStart(2, "0")} {p.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
